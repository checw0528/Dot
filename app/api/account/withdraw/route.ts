import { createClient as createSupabaseClient } from '@supabase/supabase-js';
import { NextResponse } from 'next/server';
import { z } from 'zod';

import { createAdminClient } from '@/lib/supabase/admin';
import { createClient } from '@/lib/supabase/server';
import type { Database } from '@/types/database.types';

const PROFILE_ASSETS_BUCKET = 'profile-assets';
const STORAGE_LIST_LIMIT = 100;
const STORAGE_REMOVE_BATCH_SIZE = 100;

const withdrawSchema = z.object({
  password: z.string().min(1, { error: '현재 비밀번호를 입력해 주세요.' }),
  agreed: z.literal(true, { error: '탈퇴 안내 사항에 동의해 주세요.' }),
});

type WithdrawResponseBody =
  | { ok: true }
  | { ok: false; message: string; fieldErrors?: Record<string, string[]> };

function jsonResponse(body: WithdrawResponseBody, status = 200) {
  return NextResponse.json(body, {
    status,
    headers: { 'Cache-Control': 'no-store' },
  });
}

async function verifyCurrentPassword(email: string, password: string, expectedUserId: string) {
  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

  if (!supabaseUrl || !supabaseAnonKey) {
    throw new Error(
      'Supabase 환경 변수(NEXT_PUBLIC_SUPABASE_URL, NEXT_PUBLIC_SUPABASE_ANON_KEY)가 설정되지 않았습니다.',
    );
  }

  // 기존 요청 쿠키 세션을 덮어쓰지 않도록 별도의 비영속 클라이언트로 비밀번호만 검증합니다.
  const verifyClient = createSupabaseClient<Database>(supabaseUrl, supabaseAnonKey, {
    auth: {
      autoRefreshToken: false,
      persistSession: false,
    },
  });

  const { data, error } = await verifyClient.auth.signInWithPassword({ email, password });

  if (error) {
    if (error.status === 429) {
      return { ok: false as const, reason: 'rate_limited' as const };
    }

    if (error.code === 'invalid_credentials' || error.status === 400) {
      return { ok: false as const, reason: 'invalid_password' as const };
    }

    console.error('[POST /api/account/withdraw] password verify failed', error);
    return { ok: false as const, reason: 'server_error' as const };
  }

  if (data.user?.id !== expectedUserId) {
    return { ok: false as const, reason: 'invalid_password' as const };
  }

  return { ok: true as const };
}

async function listProfileAssetPaths(
  admin: ReturnType<typeof createAdminClient>,
  prefix: string,
): Promise<string[]> {
  const collected: string[] = [];
  let offset = 0;

  while (true) {
    const { data, error } = await admin.storage.from(PROFILE_ASSETS_BUCKET).list(prefix, {
      limit: STORAGE_LIST_LIMIT,
      offset,
    });

    if (error) {
      console.error('[POST /api/account/withdraw] storage list failed', { prefix, error });
      break;
    }

    if (!data || data.length === 0) {
      break;
    }

    for (const item of data) {
      const fullPath = `${prefix}/${item.name}`;
      // Supabase Storage list에서 폴더 항목은 id가 null입니다.
      if (item.id === null) {
        const nested = await listProfileAssetPaths(admin, fullPath);
        collected.push(...nested);
      } else {
        collected.push(fullPath);
      }
    }

    if (data.length < STORAGE_LIST_LIMIT) {
      break;
    }

    offset += data.length;
  }

  return collected;
}

async function cleanupWithdrawStorage(
  admin: ReturnType<typeof createAdminClient>,
  userId: string,
  rpcTargets: { bucket_id: string; storage_path: string }[],
) {
  const pathsByBucket = new Map<string, Set<string>>();

  for (const row of rpcTargets) {
    if (!row.bucket_id || !row.storage_path) continue;
    const set = pathsByBucket.get(row.bucket_id) ?? new Set<string>();
    set.add(row.storage_path);
    pathsByBucket.set(row.bucket_id, set);
  }

  // 회원의 profile-assets 폴더에 남아 있는 미참조 파일까지 함께 정리합니다.
  const remainingProfileFiles = await listProfileAssetPaths(admin, userId);
  if (remainingProfileFiles.length > 0) {
    const profileSet = pathsByBucket.get(PROFILE_ASSETS_BUCKET) ?? new Set<string>();
    for (const path of remainingProfileFiles) {
      profileSet.add(path);
    }
    pathsByBucket.set(PROFILE_ASSETS_BUCKET, profileSet);
  }

  for (const [bucketId, pathSet] of pathsByBucket.entries()) {
    const paths = Array.from(pathSet);
    for (let i = 0; i < paths.length; i += STORAGE_REMOVE_BATCH_SIZE) {
      const batch = paths.slice(i, i + STORAGE_REMOVE_BATCH_SIZE);
      const { error } = await admin.storage.from(bucketId).remove(batch);
      if (error) {
        console.error('[POST /api/account/withdraw] storage remove failed', {
          userId,
          bucketId,
          batch,
          error,
        });
      }
    }
  }
}

export async function POST(request: Request) {
  // 1. 로그인 및 활성 계정 확인
  const supabase = await createClient();
  const {
    data: { user },
    error: userError,
  } = await supabase.auth.getUser();

  if (userError || !user || !user.email) {
    return jsonResponse({ ok: false, message: '로그인이 필요합니다.' }, 401);
  }

  const { data: isActive, error: activeError } = await supabase.rpc('is_active_user');
  if (activeError) {
    console.error('[POST /api/account/withdraw] is_active_user failed', activeError);
    return jsonResponse({ ok: false, message: '계정 상태를 확인하지 못했습니다.' }, 500);
  }
  if (isActive !== true) {
    return jsonResponse({ ok: false, message: '탈퇴를 진행할 수 없는 계정 상태입니다.' }, 403);
  }

  // 2. 입력 검증
  const rawBody: unknown = await request.json().catch(() => null);
  const parsed = withdrawSchema.safeParse(rawBody);

  if (!parsed.success) {
    return jsonResponse(
      {
        ok: false,
        message: '입력값을 확인해 주세요.',
        fieldErrors: z.flattenError(parsed.error).fieldErrors,
      },
      400,
    );
  }

  // 3. 되돌릴 수 없는 DB 변경 전에 서버 관리자 클라이언트 설정을 먼저 검증합니다.
  let admin: ReturnType<typeof createAdminClient>;
  try {
    admin = createAdminClient();
  } catch (error) {
    console.error('[POST /api/account/withdraw] admin client init failed', error);
    return jsonResponse(
      { ok: false, message: '서버 설정이 완료되지 않아 탈퇴를 처리할 수 없습니다.' },
      500,
    );
  }

  // 4. 현재 비밀번호 재확인
  const passwordCheck = await verifyCurrentPassword(user.email, parsed.data.password, user.id);
  if (!passwordCheck.ok) {
    if (passwordCheck.reason === 'invalid_password') {
      return jsonResponse(
        {
          ok: false,
          message: '현재 비밀번호가 일치하지 않습니다.',
          fieldErrors: { password: ['현재 비밀번호가 일치하지 않습니다.'] },
        },
        400,
      );
    }
    if (passwordCheck.reason === 'rate_limited') {
      return jsonResponse(
        {
          ok: false,
          message: '비밀번호 확인 요청이 너무 많습니다. 잠시 후 다시 시도해 주세요.',
        },
        429,
      );
    }
    return jsonResponse(
      { ok: false, message: '비밀번호 확인 중 오류가 발생했습니다. 잠시 후 다시 시도해 주세요.' },
      500,
    );
  }

  // 사용자 JWT로 탈퇴 RPC를 실행해 본인/활성 상태/마지막 활성 관리자 보호 규칙을 DB에서 검증합니다.
  const { data: storageTargets, error: withdrawError } = await supabase.rpc(
    'withdraw_user_account',
    {
      p_target_user_id: user.id,
    },
  );

  if (withdrawError) {
    console.error('[POST /api/account/withdraw] withdraw_user_account failed', withdrawError);

    if (withdrawError.message.includes('활성 관리자 최소 1명 필요')) {
      return jsonResponse(
        {
          ok: false,
          message: '다른 활성 관리자가 최소 1명 이상 있어야 탈퇴할 수 있습니다.',
        },
        409,
      );
    }

    if (withdrawError.message.includes('탈퇴 권한 없음')) {
      return jsonResponse({ ok: false, message: '탈퇴 권한이 없습니다.' }, 403);
    }

    return jsonResponse(
      { ok: false, message: '회원 탈퇴 처리 중 오류가 발생했습니다. 잠시 후 다시 시도해 주세요.' },
      500,
    );
  }

  // DB 정리 완료 후 반환된 버킷별 파일 및 프로필 폴더 잔여 객체를 Storage API로 삭제합니다.
  await cleanupWithdrawStorage(admin, user.id, storageTargets ?? []);

  // Auth 계정 영구 삭제 (profiles.auth_user_id는 RPC에서 이미 NULL 처리되어 공개 글·댓글은 유지됨)
  const { error: deleteAuthError } = await admin.auth.admin.deleteUser(user.id);
  if (deleteAuthError) {
    console.error('[POST /api/account/withdraw] deleteUser failed', {
      userId: user.id,
      error: deleteAuthError,
    });
    await supabase.auth.signOut({ scope: 'local' }).catch(() => undefined);
    return jsonResponse(
      {
        ok: false,
        message: '계정 삭제 마무리 중 오류가 발생했습니다. 관리자에게 문의해 주세요.',
      },
      500,
    );
  }

  // 브라우저의 로그인 세션 쿠키를 로컬 범위로 정리합니다.
  const { error: signOutError } = await supabase.auth.signOut({ scope: 'local' });
  if (signOutError) {
    console.error('[POST /api/account/withdraw] signOut failed', signOutError);
  }

  return jsonResponse({ ok: true }, 200);
}

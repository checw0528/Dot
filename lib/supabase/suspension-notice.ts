import { z } from 'zod';

import type { SupabaseClient } from '@supabase/supabase-js';
import type { Database } from '@/types/database.types';

// 정지된 회원은 바로 로그아웃되므로, 안내 화면에 보여줄 정지 정보를 잠깐 담아 두는 쿠키
export const SUSPENSION_NOTICE_COOKIE = 'dot-suspension-notice';

// 링크를 미리 불러오다가 로그아웃될 수도 있어서, 어느 주소로 가든 안내할 수 있게 path를 '/'로 둔다
export const SUSPENSION_NOTICE_OPTIONS = {
  path: '/',
  maxAge: 300,
  httpOnly: true,
  sameSite: 'lax',
  secure: process.env.NODE_ENV === 'production',
} as const;

const noticeSchema = z.object({
  suspended_duration: z.string().nullable(),
  suspended_reason: z.string().nullable(),
  suspended_at: z.string().nullable(),
  suspended_until: z.string().nullable(),
  is_permanently_suspended: z.boolean().nullable(),
});

// 정지 정보를 조회한 다음 로그아웃한다 (get_my_suspension은 로그인 중에만 조회된다)
// 조회하지 못하면 안내할 내용이 없으므로 로그아웃하지 않고 null을 준다. 다음 요청 때 다시 시도한다
export async function signOutSuspendedUser(supabase: SupabaseClient<Database>) {
  const { data, error } = await supabase.rpc('get_my_suspension');
  const parsed = noticeSchema.safeParse(data?.[0]);
  if (error || !parsed.success) {
    console.error('[signOutSuspendedUser] 정지 정보 조회 실패', error ?? parsed.error);
    return null;
  }

  // 다른 기기에서도 각자 안내를 볼 수 있게 이 기기만 로그아웃한다
  const { error: signOutError } = await supabase.auth.signOut({ scope: 'local' });
  if (signOutError) console.error('[signOutSuspendedUser] 로그아웃 실패', signOutError);
  return JSON.stringify(parsed.data);
}

// 쿠키는 브라우저에서 바뀔 수 있으므로 모양을 확인하고 쓴다
export function parseSuspensionNotice(value: string | undefined) {
  if (!value) return null;
  try {
    return noticeSchema.safeParse(JSON.parse(value)).data ?? null;
  } catch {
    return null;
  }
}

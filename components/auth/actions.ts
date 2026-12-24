'use server';

import { revalidatePath } from 'next/cache';
import { cookies, headers } from 'next/headers';
import { redirect } from 'next/navigation';
import { z } from 'zod';

import { ROUTES } from '@/lib/routes';
import { createClient } from '@/lib/supabase/server';
import { SESSION_ONLY_COOKIE } from '@/lib/supabase/session-only';
import {
  signOutSuspendedUser,
  SUSPENSION_NOTICE_COOKIE,
  SUSPENSION_NOTICE_OPTIONS,
} from '@/lib/supabase/suspension-notice';

import { getAuthErrorMessage } from './auth-errors';
import { getResetSession } from './reset-session';
import {
  forgotPasswordSchema,
  loginSchema,
  NICKNAME_ERROR,
  nicknameSchema,
  resetPasswordSchema,
  signupSchema,
} from './schemas';

import type { ActionResult } from './types';

const INVALID_INPUT_MESSAGE = '입력값을 확인해 주세요.';

export async function login(_prev: ActionResult | null, formData: FormData): Promise<ActionResult> {
  const parsed = loginSchema.safeParse(Object.fromEntries(formData));
  if (!parsed.success) {
    return {
      ok: false,
      message: INVALID_INPUT_MESSAGE,
      fieldErrors: z.flattenError(parsed.error).fieldErrors,
    };
  }

  // 로그인 쿠키를 저장할 때 이 표시를 보므로 로그인하기 전에 정해 둔다
  const cookieStore = await cookies();
  if (formData.get('keepLogin') === 'on') {
    cookieStore.delete(SESSION_ONLY_COOKIE);
  } else {
    // 브라우저 클라이언트도 읽어야 해서 httpOnly를 쓰지 않는다
    cookieStore.set(SESSION_ONLY_COOKIE, '1', { path: '/', sameSite: 'lax' });
  }

  const supabase = await createClient();
  const { error } = await supabase.auth.signInWithPassword(parsed.data);
  if (error) {
    cookieStore.delete(SESSION_ONLY_COOKIE);
    console.error('[login]', error);
    return { ok: false, message: getAuthErrorMessage(error.code) };
  }

  cookieStore.delete(SUSPENSION_NOTICE_COOKIE); // 다른 계정으로 로그인했을 때 앞 계정의 안내가 남지 않게 한다
  revalidatePath('/', 'layout');

  // 정지된 회원은 로그인하지 않은 상태로 두고 안내 화면을 보여준다. 확인하지 못하면 proxy.ts가 다시 확인한다
  const { data: isActive, error: activeError } = await supabase.rpc('is_active_user');
  if (activeError) console.error('[login] 정지 여부 확인 실패', activeError);
  if (isActive === false) {
    const notice = await signOutSuspendedUser(supabase);
    if (notice) {
      cookieStore.set(SUSPENSION_NOTICE_COOKIE, notice, SUSPENSION_NOTICE_OPTIONS);
      cookieStore.delete(SESSION_ONLY_COOKIE);
    }
    redirect(ROUTES.suspended);
  }

  redirect(getSafeNextPath(formData.get('next')));
}

export async function signup(
  _prev: ActionResult | null,
  formData: FormData,
): Promise<ActionResult> {
  const parsed = signupSchema.safeParse(Object.fromEntries(formData));
  if (!parsed.success) {
    return {
      ok: false,
      message: INVALID_INPUT_MESSAGE,
      fieldErrors: z.flattenError(parsed.error).fieldErrors,
    };
  }

  const { email, password, nickname } = parsed.data;
  const nicknameResult = await checkNickname(nickname);
  if (!nicknameResult.ok) return nicknameResult;

  const supabase = await createClient();
  const { data, error } = await supabase.auth.signUp({
    email,
    password,
    // DB 트리거(handle_new_auth_user)가 이 값으로 프로필을 만든다. 세 값이 모두 있어야 가입된다
    // 약관 동의는 위의 signupSchema에서 이미 확인했다
    options: { data: { nickname, terms_agreed: true, privacy_agreed: true } },
  });
  if (error) {
    console.error('[signup]', error);
    return { ok: false, message: getAuthErrorMessage(error.code) };
  }
  // 메일 인증을 쓰면 이미 가입된 이메일도 오류 없이 빈 identities로 돌아온다
  if (data.user?.identities?.length === 0) {
    return { ok: false, message: getAuthErrorMessage('user_already_exists') };
  }
  if (!data.session) return { ok: true }; // 메일 인증이 필요한 경우

  // 가입하면 바로 로그인되므로 로그아웃하고, 가입한 정보로 직접 로그인하게 한다
  const { error: signOutError } = await supabase.auth.signOut({ scope: 'local' });
  if (signOutError) console.error('[signup] 로그아웃 실패', signOutError);
  redirect(ROUTES.login);
}

export async function checkNickname(nickname: string, userId?: string): Promise<ActionResult> {
  const parsed = nicknameSchema.safeParse(nickname);
  if (!parsed.success) {
    return {
      ok: false,
      message: INVALID_INPUT_MESSAGE,
      fieldErrors: { nickname: [NICKNAME_ERROR] },
    };
  }

  const supabase = await createClient();
  const { data: isAvailable, error } = await supabase.rpc('check_nickname_available', {
    p_nickname: parsed.data,
    p_exclude_user_id: z.uuid().safeParse(userId).data, // 프로필 수정에서는 지금 닉네임을 그대로 써도 된다
  });
  if (error) {
    console.error('[checkNickname]', error);
    return { ok: false, message: '닉네임을 확인하지 못했어요. 잠시 후 다시 시도해 주세요.' };
  }
  if (!isAvailable) {
    return {
      ok: false,
      message: INVALID_INPUT_MESSAGE,
      fieldErrors: { nickname: [NICKNAME_ERROR] },
    };
  }
  return { ok: true };
}

export async function sendPasswordResetEmail(
  _prev: ActionResult | null,
  formData: FormData,
): Promise<ActionResult> {
  const parsed = forgotPasswordSchema.safeParse(Object.fromEntries(formData));
  if (!parsed.success) {
    return {
      ok: false,
      message: INVALID_INPUT_MESSAGE,
      fieldErrors: z.flattenError(parsed.error).fieldErrors,
    };
  }

  const origin = (await headers()).get('origin');
  if (!origin) return { ok: false, message: getAuthErrorMessage(undefined) };

  const supabase = await createClient();
  const { error } = await supabase.auth.resetPasswordForEmail(parsed.data.email, {
    redirectTo: `${origin}${ROUTES.authCallback}`, // 콜백이 /reset-password로 보낸다
  });
  if (error) {
    console.error('[sendPasswordResetEmail]', error);
    return { ok: false, message: getAuthErrorMessage(error.code) };
  }
  return { ok: true }; // 가입하지 않은 이메일도 성공으로 온다 (가입 여부를 알려 주지 않는다)
}

export async function resetPassword(
  _prev: ActionResult | null,
  formData: FormData,
): Promise<ActionResult> {
  const supabase = await createClient();
  const session = await getResetSession(supabase);
  if (session.status !== 'ready') {
    return { ok: false, message: '재설정 링크가 만료됐어요. 메일을 다시 받아 주세요.' };
  }

  const parsed = resetPasswordSchema.safeParse(Object.fromEntries(formData));
  if (!parsed.success) {
    return {
      ok: false,
      message: INVALID_INPUT_MESSAGE,
      fieldErrors: z.flattenError(parsed.error).fieldErrors,
    };
  }

  const { error } = await supabase.auth.updateUser({ password: parsed.data.password });
  if (error) {
    console.error('[resetPassword]', error);
    return { ok: false, message: getAuthErrorMessage(error.code) };
  }

  // 모든 기기에서 로그아웃하고 새 비밀번호로 다시 로그인하게 한다
  const { error: signOutError } = await supabase.auth.signOut({ scope: 'global' });
  if (signOutError) console.error('[resetPassword] 로그아웃 실패', signOutError);
  else (await cookies()).delete(SESSION_ONLY_COOKIE);

  revalidatePath('/', 'layout');
  redirect(`${ROUTES.login}?reset=true`);
}

export async function logout() {
  const supabase = await createClient();
  const { error } = await supabase.auth.signOut({ scope: 'local' });
  if (error) console.error('[logout]', error);
  else (await cookies()).delete(SESSION_ONLY_COOKIE);

  revalidatePath('/', 'layout');
  redirect(ROUTES.login);
}

// 정지 안내 화면을 닫고 비회원으로 메인 피드를 본다
export async function closeSuspensionNotice() {
  (await cookies()).delete(SUSPENSION_NOTICE_COOKIE);
  revalidatePath('/', 'layout'); // 헤더도 비회원용으로 바꾼다
  redirect(ROUTES.feed);
}

// 우리 사이트 안의 주소로만 보낸다 (//evil.com 같은 외부 주소를 막는다)
function getSafeNextPath(next: FormDataEntryValue | null) {
  if (typeof next !== 'string' || !next.startsWith('/')) return ROUTES.feed;

  const base = 'http://localhost';
  if (!URL.canParse(next, base)) return ROUTES.feed;
  const { origin, pathname, search } = new URL(next, base);
  return origin === base && !pathname.startsWith('//') ? `${pathname}${search}` : ROUTES.feed;
}

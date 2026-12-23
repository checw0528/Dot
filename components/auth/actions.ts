'use server';

import { revalidatePath } from 'next/cache';
import { redirect } from 'next/navigation';
import { z } from 'zod';

import { createClient } from '@/lib/supabase/server';

import { getAuthErrorMessage } from './auth-errors';
import { ROUTES } from './auth-routes';
import { getCurrentUser } from './get-current-user';
import { loginSchema, NICKNAME_ERROR, nicknameSchema, signupSchema } from './schemas';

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

  const supabase = await createClient();
  const { error } = await supabase.auth.signInWithPassword(parsed.data);
  if (error) {
    console.error('[login]', error);
    return { ok: false, message: getAuthErrorMessage(error.code) };
  }

  revalidatePath('/', 'layout');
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

  revalidatePath('/', 'layout');
  redirect(ROUTES.afterLogin);
}

export async function checkNickname(nickname: string): Promise<ActionResult> {
  const parsed = nicknameSchema.safeParse(nickname);
  if (!parsed.success) {
    return {
      ok: false,
      message: INVALID_INPUT_MESSAGE,
      fieldErrors: { nickname: [NICKNAME_ERROR] },
    };
  }

  const supabase = await createClient();
  const user = await getCurrentUser(supabase);
  const { data: isAvailable, error } = await supabase.rpc('check_nickname_available', {
    p_nickname: parsed.data,
    p_exclude_user_id: user?.id, // 프로필 수정에서는 지금 내 닉네임을 그대로 써도 된다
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

export async function logout() {
  const supabase = await createClient();
  const { error } = await supabase.auth.signOut({ scope: 'local' });
  if (error) console.error('[logout]', error);

  revalidatePath('/', 'layout');
  redirect(ROUTES.login);
}

// 우리 사이트 안의 주소로만 보낸다 (//evil.com 같은 외부 주소를 막는다)
function getSafeNextPath(next: FormDataEntryValue | null) {
  if (typeof next !== 'string' || !next.startsWith('/')) return ROUTES.afterLogin;

  const base = 'http://localhost';
  if (!URL.canParse(next, base)) return ROUTES.afterLogin;
  const { origin, pathname, search } = new URL(next, base);
  return origin === base && !pathname.startsWith('//') ? `${pathname}${search}` : ROUTES.afterLogin;
}

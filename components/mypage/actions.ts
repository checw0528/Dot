'use server';

import { revalidatePath } from 'next/cache';
import { redirect } from 'next/navigation';
import { z } from 'zod';

import { getAuthErrorMessage } from '@/components/auth/auth-errors';
import { getCurrentUser } from '@/components/auth/get-current-user';
import { createClient } from '@/lib/supabase/server';

import { ROUTES } from './mypage-routes';
import { writeProfile } from './profile-mutations';
import { passwordChangeSchema } from './schemas';

import type { ActionResult } from '@/components/auth/types';

export async function updateProfile(formData: FormData): Promise<ActionResult> {
  const supabase = await createClient();
  const user = await getCurrentUser(supabase);
  if (!user) return { ok: false, message: '로그인이 필요해요. 다시 로그인해 주세요.' };

  const result = await writeProfile(supabase, user.id, formData);
  if (!result.ok) return result;

  revalidatePath('/', 'layout'); // 헤더에도 닉네임이 나와서 전체를 갱신한다
  redirect(`${ROUTES.mypage}?saved=profile`); // 마이페이지에서 저장 알림을 띄운다
}

export async function changePassword(
  _prev: ActionResult | null,
  formData: FormData,
): Promise<ActionResult> {
  const supabase = await createClient();
  const user = await getCurrentUser(supabase);
  if (!user?.email) return { ok: false, message: '로그인이 필요해요. 다시 로그인해 주세요.' };

  const parsed = passwordChangeSchema.safeParse(Object.fromEntries(formData));
  if (!parsed.success) {
    return {
      ok: false,
      message: '입력값을 확인해 주세요.',
      fieldErrors: z.flattenError(parsed.error).fieldErrors,
    };
  }

  // 현재 비밀번호가 맞는지 다시 로그인해서 확인한다
  const { currentPassword, newPassword } = parsed.data;
  const { error: loginError } = await supabase.auth.signInWithPassword({
    email: user.email,
    password: currentPassword,
  });
  if (loginError?.code === 'invalid_credentials') {
    return {
      ok: false,
      message: '입력값을 확인해 주세요.',
      fieldErrors: { currentPassword: ['현재 비밀번호가 맞지 않아요.'] },
    };
  }
  if (loginError) {
    console.error('[changePassword]', loginError);
    return { ok: false, message: getAuthErrorMessage(loginError.code) };
  }

  const { error } = await supabase.auth.updateUser({
    password: newPassword,
    current_password: currentPassword,
  });
  if (error) {
    console.error('[changePassword]', error);
    return { ok: false, message: getAuthErrorMessage(error.code) };
  }

  // 비밀번호를 바꾸면 다른 기기에서는 다시 로그인하게 한다
  const { error: signOutError } = await supabase.auth.signOut({ scope: 'others' });
  if (signOutError) console.error('[changePassword] 다른 기기 로그아웃 실패', signOutError);

  return { ok: true };
}

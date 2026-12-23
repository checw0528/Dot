'use server';

import { revalidatePath } from 'next/cache';
import { redirect } from 'next/navigation';
import { z } from 'zod';

import { getAuthErrorMessage } from '@/components/auth/auth-errors';
import { getCurrentUser } from '@/components/auth/get-current-user';
import { NICKNAME_ERROR } from '@/components/auth/schemas';
import { PROFILE_BUCKET } from '@/components/common/profile-asset';
import { createClient } from '@/lib/supabase/server';

import { ROUTES } from './mypage-routes';
import { passwordChangeSchema, profileSchema } from './schemas';

import type { ActionResult } from '@/components/auth/types';

const SAVE_FAILED = '프로필을 저장하지 못했어요. 잠시 후 다시 시도해 주세요.';
const UNIQUE_VIOLATION = '23505'; // Postgres 오류 코드: 이미 있는 값

export async function updateProfile(
  _prev: ActionResult | null,
  formData: FormData,
): Promise<ActionResult> {
  const supabase = await createClient();
  const user = await getCurrentUser(supabase);
  if (!user) return { ok: false, message: '로그인이 필요해요. 다시 로그인해 주세요.' };

  const parsed = profileSchema.safeParse(Object.fromEntries(formData));
  if (!parsed.success) {
    return {
      ok: false,
      message: '기본 정보의 입력값을 확인해 주세요.',
      fieldErrors: z.flattenError(parsed.error).fieldErrors,
    };
  }

  const { nickname, bio, schoolMajor, gradeStatus, field, job, bannerIcon } = parsed.data;
  const avatarPath = getImagePath(formData.get('avatarPath'), `${user.id}/avatar-`);
  const bannerPath = getImagePath(formData.get('bannerPath'), `${user.id}/banner-`);
  // 한 칸에 '학교 전공'으로 입력받아 첫 띄어쓰기에서 나눈다
  const [school, ...majorWords] = schoolMajor.split(/\s+/);

  const { data: saved, error: savedError } = await supabase
    .from('profiles')
    .select('avatar_path, banner_path')
    .eq('auth_user_id', user.id)
    .maybeSingle();
  if (savedError || !saved) {
    console.error('[updateProfile]', savedError ?? '프로필이 없음');
    return { ok: false, message: SAVE_FAILED };
  }

  const { data, error } = await supabase
    .from('profiles')
    .update({
      nickname,
      bio: bio || null,
      school: school || null,
      major: majorWords.join(' ') || null,
      grade_status: gradeStatus || null,
      desired_field: field || null,
      desired_job: job || null,
      banner_icon: bannerIcon,
      avatar_path: avatarPath, // undefined면 바꾸지 않는다
      banner_path: bannerPath,
    })
    .eq('auth_user_id', user.id)
    .select('id');

  if (error?.code === UNIQUE_VIOLATION) {
    return {
      ok: false,
      message: '기본 정보의 입력값을 확인해 주세요.',
      fieldErrors: { nickname: [NICKNAME_ERROR] },
    };
  }
  if (error || data.length === 0) {
    console.error('[updateProfile]', error ?? '수정된 프로필이 없음');
    return { ok: false, message: SAVE_FAILED };
  }

  // 새 사진이 저장된 다음에 예전 사진 파일을 지운다
  const oldPaths = [
    avatarPath !== undefined && saved.avatar_path,
    bannerPath !== undefined && saved.banner_path,
  ].filter((path) => typeof path === 'string');
  if (oldPaths.length > 0) {
    const { error: removeError } = await supabase.storage.from(PROFILE_BUCKET).remove(oldPaths);
    if (removeError) console.error('[updateProfile] 예전 사진 삭제 실패', removeError);
  }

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

// 값이 없으면 undefined(그대로 둠), 빈 값이면 null(기본 이미지), 아니면 내 폴더의 경로
function getImagePath(value: FormDataEntryValue | null, prefix: string) {
  if (value === '') return null;
  if (typeof value !== 'string' || !value.startsWith(prefix)) return undefined;
  return /^[\w-]+\.(jpg|png|webp)$/.test(value.slice(prefix.length)) ? value : undefined;
}

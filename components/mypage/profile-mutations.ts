import 'server-only';

import { z } from 'zod';

import { NICKNAME_ERROR } from '@/components/auth/schemas';
import { PROFILE_BUCKET } from '@/components/common/profile-asset';

import { profileSchema } from './schemas';

import type { SupabaseClient } from '@supabase/supabase-js';
import type { ActionResult } from '@/components/auth/types';
import type { Database } from '@/types/database.types';

const SAVE_FAILED = '프로필을 저장하지 못했어요. 잠시 후 다시 시도해 주세요.';
const UNIQUE_VIOLATION = '23505'; // Postgres 오류 코드: 이미 있는 값

// 본인 화면과 관리자 화면이 같이 쓴다. 권한은 부르는 Server Action에서 먼저 확인한다
export async function writeProfile(
  supabase: SupabaseClient<Database>,
  userId: string,
  formData: FormData,
): Promise<ActionResult> {
  const parsed = profileSchema.safeParse(Object.fromEntries(formData));
  if (!parsed.success) {
    return {
      ok: false,
      message: '기본 정보의 입력값을 확인해 주세요.',
      fieldErrors: z.flattenError(parsed.error).fieldErrors,
    };
  }

  const { nickname, bio, schoolMajor, gradeStatus, field, job, bannerIcon } = parsed.data;
  const avatarPath = getImagePath(formData.get('avatarPath'), `${userId}/avatar-`);
  const bannerPath = getImagePath(formData.get('bannerPath'), `${userId}/banner-`);
  // 한 칸에 '학교 전공'으로 입력받아 첫 띄어쓰기에서 나눈다
  const [school, ...majorWords] = schoolMajor.split(/\s+/);

  const { data: saved, error: savedError } = await supabase
    .from('profiles')
    .select('avatar_path, banner_path')
    .eq('id', userId)
    .is('deleted_at', null)
    .maybeSingle();
  if (savedError || !saved) {
    console.error('[writeProfile]', savedError ?? '프로필이 없음');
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
    .eq('id', userId)
    .is('deleted_at', null)
    .select('id');

  if (error?.code === UNIQUE_VIOLATION) {
    return {
      ok: false,
      message: '기본 정보의 입력값을 확인해 주세요.',
      fieldErrors: { nickname: [NICKNAME_ERROR] },
    };
  }
  if (error || data.length === 0) {
    console.error('[writeProfile]', error ?? '수정된 프로필이 없음');
    return { ok: false, message: SAVE_FAILED };
  }

  // 새 사진이 저장된 다음에 예전 사진 파일을 지운다
  const oldPaths = [
    avatarPath !== undefined && saved.avatar_path,
    bannerPath !== undefined && saved.banner_path,
  ].filter((path) => typeof path === 'string');
  if (oldPaths.length > 0) {
    const { error: removeError } = await supabase.storage.from(PROFILE_BUCKET).remove(oldPaths);
    if (removeError) console.error('[writeProfile] 예전 사진 삭제 실패', removeError);
  }

  return { ok: true };
}

// 값이 없으면 undefined(그대로 둠), 빈 값이면 null(기본 이미지), 아니면 그 회원 폴더의 경로
function getImagePath(value: FormDataEntryValue | null, prefix: string) {
  if (value === '') return null;
  if (typeof value !== 'string' || !value.startsWith(prefix)) return undefined;
  return /^[\w-]+\.(jpg|png|webp)$/.test(value.slice(prefix.length)) ? value : undefined;
}

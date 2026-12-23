import 'server-only';

import { cache } from 'react';
import { redirect } from 'next/navigation';
import { connection } from 'next/server';

import { getCurrentUser } from '@/components/auth/get-current-user';
import { getProfileAssetUrl } from '@/components/common/profile-asset';
import { createClient } from '@/lib/supabase/server';

import { ROUTES } from './mypage-routes';
import { BANNER_ICON_IDS } from './schemas';

import type { Profile } from './types';

// 로그인한 사람의 프로필. 한 화면에서 여러 번 불러도 DB는 한 번만 조회한다
export const getMyProfile = cache(async (): Promise<Profile> => {
  await connection();
  const supabase = await createClient();
  const user = await getCurrentUser(supabase);
  if (!user) redirect(ROUTES.login);

  const { data, error } = await supabase
    .from('profiles')
    .select(
      'nickname, bio, school, major, grade_status, desired_field, desired_job, avatar_path, banner_path, banner_icon',
    )
    .eq('auth_user_id', user.id)
    .maybeSingle();
  if (error || !data) {
    console.error('[getMyProfile]', error);
    throw new Error('프로필을 불러오지 못했습니다.');
  }

  return {
    nickname: data.nickname ?? '',
    email: user.email ?? '',
    bio: data.bio ?? '',
    school: data.school ?? '',
    major: data.major ?? '',
    gradeStatus: data.grade_status ?? '',
    field: data.desired_field ?? '',
    job: data.desired_job ?? '',
    avatarUrl: getProfileAssetUrl(supabase, data.avatar_path),
    bannerUrl: getProfileAssetUrl(supabase, data.banner_path),
    bannerIcon: BANNER_ICON_IDS.find((id) => id === data.banner_icon) ?? 'none',
  };
});

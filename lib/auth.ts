import 'server-only';

import { cache } from 'react';
import { io } from 'next/cache';

import { createClient } from '@/lib/supabase/server';

export type CurrentUser = {
  id: string; // profiles.id (게시글의 author_id와 같은 값)
  nickname: string | null;
  isAdmin: boolean;
};

// 한 요청 안에서는 여러 번 불러도 한 번만 조회합니다.
export const getCurrentUser = cache(async (): Promise<CurrentUser | null> => {
  // Supabase가 로그인 만료를 현재 시각으로 확인하므로, 미리 렌더링할 때 실행되지 않게 합니다.
  await io();
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) return null;

  const [profile, admin] = await Promise.all([
    supabase.from('profiles').select('id, nickname').eq('auth_user_id', user.id).maybeSingle(),
    supabase.rpc('is_admin'),
  ]);
  if (profile.error) console.error('[getCurrentUser]', profile.error);
  if (admin.error) console.error('[getCurrentUser]', admin.error);
  if (!profile.data) return null;

  return { ...profile.data, isAdmin: admin.data === true };
});

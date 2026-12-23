import 'server-only';

import { connection } from 'next/server';

import { getCurrentUser } from '@/components/auth/get-current-user';
import { getNotificationSummary } from '@/components/notification/queries';
import { createClient } from '@/lib/supabase/server';

import { getProfileAssetUrl } from './profile-asset';

import type { Viewer } from './types';

// 지금 로그인한 사람. 로그인하지 않았으면 guest
export async function getViewer(): Promise<Viewer> {
  await connection(); // 로그인 정보는 사람마다 다르므로 미리 만들어 두지 않고 요청이 올 때 읽는다
  const supabase = await createClient();
  const user = await getCurrentUser(supabase);
  if (!user) return { role: 'guest' };

  const [profileRes, notificationSummary] = await Promise.all([
    supabase
      .from('profiles')
      .select('nickname, role, avatar_path')
      .eq('auth_user_id', user.id)
      .maybeSingle(),
    getNotificationSummary(supabase, user.id),
  ]);
  const { data: profile, error } = profileRes;
  if (error || !profile) console.error('[getViewer] 프로필을 찾지 못함', error);

  return {
    role: profile?.role === 'admin' ? 'admin' : 'user',
    nickname: profile?.nickname ?? '회원',
    avatarUrl: getProfileAssetUrl(supabase, profile?.avatar_path ?? null),
    hasNewNotification: notificationSummary.unreadCount > 0,
    unreadNotificationCount: notificationSummary.unreadCount,
    notifications: notificationSummary.items,
  };
}

import 'server-only';

import { cache } from 'react';
import { redirect } from 'next/navigation';
import { connection } from 'next/server';

import { getCurrentUser as getAuthUser } from '@/components/auth/get-current-user';
import { getProfileAssetUrl } from '@/components/common/profile-asset';
import { getCurrentUser } from '@/lib/auth';
import { formatDate } from '@/lib/date';
import { createClient } from '@/lib/supabase/server';

import { ROUTES } from './mypage-routes';
import { BANNER_ICON_IDS } from './schemas';

import type { LikedPost, MyComment, PagedItems, Profile } from './types';

const LIKED_POSTS_PAGE_SIZE = 6;
const COMMENTS_PAGE_SIZE = 4;

const getRange = (page: number, pageSize: number) =>
  [(page - 1) * pageSize, page * pageSize - 1] as const;

// 좋아요를 취소했을 때처럼 없는 페이지를 열면 첫 페이지를 보여준다
const isPastLastPage = (error: { code: string }, page: number) =>
  error.code === 'PGRST103' && page > 1;

// 로그인한 사람의 프로필. 한 화면에서 여러 번 불러도 DB는 한 번만 조회한다
export const getMyProfile = cache(async (): Promise<Profile> => {
  await connection();
  const supabase = await createClient();
  const user = await getAuthUser(supabase);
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

// 아래 목록 조회는 실패하면 null을 주고, 화면은 그 자리에만 안내를 보여준다
export async function getMyLikedPosts(page: number): Promise<PagedItems<LikedPost> | null> {
  await connection();
  const user = await getCurrentUser();
  if (!user) redirect(ROUTES.login);

  const supabase = await createClient();
  // !inner: 삭제되거나 비공개로 바뀌어 볼 수 없는 글은 목록과 개수에서 뺀다
  const { data, error, count } = await supabase
    .from('likes')
    .select(
      'post_id, posts!likes_post_id_fkey!inner(profiles!posts_author_id_fkey(nickname, deleted_at))',
      { count: 'exact' },
    )
    .eq('user_id', user.id)
    .order('created_at', { ascending: false })
    .order('post_id', { ascending: false })
    .range(...getRange(page, LIKED_POSTS_PAGE_SIZE));
  if (error) {
    if (isPastLastPage(error, page)) return getMyLikedPosts(1);
    console.error('[getMyLikedPosts]', error);
    return null;
  }

  const items = data.map(({ post_id, posts: { profiles: author } }) => ({
    id: String(post_id),
    authorNickname: author?.deleted_at || !author?.nickname ? null : author.nickname,
  }));
  return { items, page, pageCount: Math.ceil((count ?? 0) / LIKED_POSTS_PAGE_SIZE) };
}

export async function getMyComments(page: number): Promise<PagedItems<MyComment> | null> {
  await connection();
  const user = await getCurrentUser();
  if (!user) redirect(ROUTES.login);

  const supabase = await createClient();
  const { data, error, count } = await supabase
    .from('comments')
    .select('id, content, created_at, posts!comments_post_id_fkey(title)', { count: 'exact' })
    .eq('author_id', user.id)
    .eq('is_deleted', false)
    .order('created_at', { ascending: false })
    .order('id', { ascending: false })
    .range(...getRange(page, COMMENTS_PAGE_SIZE));
  if (error) {
    if (isPastLastPage(error, page)) return getMyComments(1);
    console.error('[getMyComments]', error);
    return null;
  }

  const items = data.map((comment) => ({
    id: String(comment.id),
    content: comment.content,
    // 글이 비공개로 바뀌면 댓글은 남아 있어도 제목은 볼 수 없다
    postTitle: comment.posts ? comment.posts.title || '제목 없음' : '볼 수 없는 게시물',
    createdAt: formatDate(comment.created_at),
  }));
  return { items, page, pageCount: Math.ceil((count ?? 0) / COMMENTS_PAGE_SIZE) };
}

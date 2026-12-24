import 'server-only';

import { cache } from 'react';
import { redirect } from 'next/navigation';
import { connection } from 'next/server';

import { getCurrentUser as getAuthUser } from '@/components/auth/get-current-user';
import { getProfileAssetUrl } from '@/components/common/profile-asset';
import { getThumbnailId } from '@/components/post/queries';
import { getTodayInKorea } from '@/components/schedule/calendar';
import { getCurrentUser } from '@/lib/auth';
import { formatDate } from '@/lib/date';
import { createClient } from '@/lib/supabase/server';

import { ROUTES } from './mypage-routes';
import { BANNER_ICON_IDS } from './schemas';

import type { SupabaseClient } from '@supabase/supabase-js';
import type { Database } from '@/types/database.types';
import type { LikedPost, MyComment, MyPost, PagedItems, Profile, ProfileInfo } from './types';

const MY_POSTS_PAGE_SIZE = 9;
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

  const profile = await getProfileById(supabase, user.id);
  if (!profile) throw new Error('프로필을 불러오지 못했습니다.');
  return { ...profile, email: user.email ?? '' };
});

// 본인 화면과 관리자 화면이 같이 쓴다. 없거나 탈퇴한 회원이면 null, 불러오지 못하면 오류 화면으로 보낸다
export async function getProfileById(
  supabase: SupabaseClient<Database>,
  userId: string,
): Promise<ProfileInfo | null> {
  const { data, error } = await supabase
    .from('profiles')
    .select(
      'id, nickname, bio, school, major, grade_status, desired_field, desired_job, avatar_path, banner_path, banner_icon',
    )
    .eq('id', userId)
    .is('deleted_at', null)
    .maybeSingle();
  if (error) throw new Error('프로필을 불러오지 못했습니다.', { cause: error });
  if (!data) return null;

  return {
    id: data.id,
    nickname: data.nickname ?? '',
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
}

// 아래 목록 조회는 실패하면 null을 주고, 화면은 그 자리에만 안내를 보여준다
// 내 공개·비공개 글. 임시저장 글은 글쓰기 화면의 '임시저장된 글'에서만 본다
export async function getMyPosts(page: number): Promise<PagedItems<MyPost> | null> {
  await connection();
  const user = await getCurrentUser();
  if (!user) redirect(ROUTES.login);

  const supabase = await createClient();
  const { data, error, count } = await supabase
    .from('posts')
    .select(
      'id, title, visibility, published_at, created_at, thumbnail_image_id, work_types(name), post_images!post_images_post_id_fkey(id, sort_order)',
      { count: 'exact' },
    )
    .eq('author_id', user.id)
    .eq('status', 'published')
    .order('published_at', { ascending: false })
    .order('id', { ascending: false })
    .range(...getRange(page, MY_POSTS_PAGE_SIZE));
  if (error) {
    if (isPastLastPage(error, page)) return getMyPosts(1);
    console.error('[getMyPosts]', error);
    return null;
  }

  const items = data.map((post) => ({
    id: String(post.id),
    title: post.title || '제목 없음',
    workTypeName: post.work_types?.name ?? '',
    imageId: getThumbnailId(post),
    isPrivate: post.visibility === 'private',
    publishedAt: formatDate(post.published_at ?? post.created_at),
  }));
  return { items, page, pageCount: Math.ceil((count ?? 0) / MY_POSTS_PAGE_SIZE) };
}

// 이번 달(한국 시간)에 처음 게시한 글의 수. 비공개 글은 넣고 임시저장 글은 뺀다
export async function getMonthlyPostCount(): Promise<number | null> {
  await connection();
  const user = await getCurrentUser();
  if (!user) redirect(ROUTES.login);

  const supabase = await createClient();
  const { count, error } = await supabase
    .from('posts')
    .select('id', { count: 'exact', head: true })
    .eq('author_id', user.id)
    .eq('status', 'published')
    .gte('published_at', `${getTodayInKorea().slice(0, 7)}-01T00:00:00+09:00`);
  if (error) {
    console.error('[getMonthlyPostCount]', error);
    return null;
  }
  return count;
}

export async function getMyLikedPosts(page: number): Promise<PagedItems<LikedPost> | null> {
  await connection();
  const user = await getCurrentUser();
  if (!user) redirect(ROUTES.login);

  const supabase = await createClient();
  // !inner: 삭제되거나 비공개로 바뀐 글은 목록과 개수에서 뺀다.
  // 작성자와 관리자는 비공개 글도 조회되므로 공개 글만 고르는 조건을 따로 건다
  const { data, error, count } = await supabase
    .from('likes')
    .select(
      'post_id, posts!likes_post_id_fkey!inner(title, like_count, thumbnail_image_id, post_images!post_images_post_id_fkey(id, sort_order), profiles!posts_author_id_fkey(nickname, deleted_at))',
      { count: 'exact' },
    )
    .eq('user_id', user.id)
    .eq('posts.status', 'published')
    .eq('posts.visibility', 'public')
    .order('created_at', { ascending: false })
    .order('post_id', { ascending: false })
    .range(...getRange(page, LIKED_POSTS_PAGE_SIZE));
  if (error) {
    if (isPastLastPage(error, page)) return getMyLikedPosts(1);
    console.error('[getMyLikedPosts]', error);
    return null;
  }

  const items = data.map(({ post_id, posts: post }) => ({
    id: post_id,
    title: post.title || '제목 없음',
    authorNickname: post.profiles?.deleted_at ? null : (post.profiles?.nickname ?? null),
    imageId: getThumbnailId(post),
    likeCount: post.like_count,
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
    .select('id, content, created_at, posts!comments_post_id_fkey(id, title)', { count: 'exact' })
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
    postId: comment.posts?.id ?? null,
    // 글이 비공개로 바뀌면 댓글은 남아 있어도 제목은 볼 수 없다
    postTitle: comment.posts ? comment.posts.title || '제목 없음' : '볼 수 없는 게시물',
    createdAt: formatDate(comment.created_at),
  }));
  return { items, page, pageCount: Math.ceil((count ?? 0) / COMMENTS_PAGE_SIZE) };
}

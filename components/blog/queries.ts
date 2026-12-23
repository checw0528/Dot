import 'server-only';

import { cache } from 'react';
import { io } from 'next/cache';

import { getLikedPostIds } from '@/components/like/queries';
import { getThumbnailId } from '@/components/post/queries';
import { getCurrentUser } from '@/lib/auth';
import { createClient } from '@/lib/supabase/server';

import { careersSchema, externalLinksSchema, skillGroupsSchema, type BlogProfile } from './schemas';

export const WORKS_PER_PAGE = 9;

export type Work = {
  id: number;
  title: string;
  summary: string;
  workTypeId: number | null;
  workTypeName: string;
  imageId: string | null;
  isPrivate: boolean;
  isPinned: boolean;
  viewCount: number;
  likeCount: number;
  isLiked: boolean;
};

const WORK_COLUMNS =
  `id, title, content_text, visibility, pinned_at, work_type_id, thumbnail_image_id,
  view_count, like_count, work_types(name), post_images!post_images_post_id_fkey(id, sort_order)` as const;

function decodeNickname(value: string) {
  try {
    return decodeURIComponent(value);
  } catch {
    return value;
  }
}

// 없는 닉네임과 탈퇴한 사용자는 null입니다 (404).
export const getBlogOwner = cache(async (nicknameParam: string) => {
  await io();
  const supabase = await createClient();
  const [{ data: owner, error }, user] = await Promise.all([
    supabase
      .from('profiles')
      .select('id, nickname, banner_path, banner_icon')
      .eq('nickname', decodeNickname(nicknameParam))
      .is('deleted_at', null)
      .maybeSingle(),
    getCurrentUser(),
  ]);
  if (error) throw new Error('블로그를 불러오지 못했습니다.', { cause: error });
  if (!owner?.nickname) return null;

  const isMine = user?.id === owner.id;
  return {
    id: owner.id,
    nickname: owner.nickname,
    bannerPath: owner.banner_path,
    bannerIcon: owner.banner_icon,
    isMine,
    canManage: isMine || user?.isAdmin === true,
  };
});

export type BlogOwner = NonNullable<Awaited<ReturnType<typeof getBlogOwner>>>;

// isReadable이 false면 읽지 못한 항목이 빈 값이라, 그대로 저장하면 원래 내용이 지워집니다.
export async function getBlogProfile(
  ownerId: string,
): Promise<{ profile: BlogProfile; isReadable: boolean }> {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from('blog_profiles')
    .select(
      `headline, introduction, namecard_name, namecard_handle, namecard_education,
       namecard_target_job, namecard_image_path, careers, skill_groups, external_links,
       contact_email, contact_message`,
    )
    .eq('user_id', ownerId)
    .maybeSingle();
  if (error) throw new Error('블로그 소개를 불러오지 못했습니다.', { cause: error });

  const careers = careersSchema.safeParse(data?.careers ?? []);
  const skillGroups = skillGroupsSchema.safeParse(data?.skill_groups ?? []);
  const externalLinks = externalLinksSchema.safeParse(data?.external_links ?? []);
  [careers, skillGroups, externalLinks].forEach((parsed) => {
    if (!parsed.success) console.error('[getBlogProfile] 저장된 형식이 달라요', parsed.error);
  });
  const profile = {
    headline: data?.headline ?? '',
    introduction: data?.introduction ?? '',
    namecardName: data?.namecard_name ?? '',
    namecardHandle: data?.namecard_handle ?? '',
    namecardEducation: data?.namecard_education ?? '',
    namecardTargetJob: data?.namecard_target_job ?? '',
    namecardImagePath: data?.namecard_image_path ?? null,
    careers: careers.data ?? [],
    skillGroups: skillGroups.data ?? [],
    externalLinks: externalLinks.data ?? [],
    contactEmail: data?.contact_email ?? '',
    contactMessage: data?.contact_message ?? '',
  };
  return {
    profile,
    isReadable: careers.success && skillGroups.success && externalLinks.success,
  };
}

type WorkRow = {
  id: number;
  title: string | null;
  content_text: string | null;
  visibility: string;
  pinned_at: string | null;
  work_type_id: number | null;
  thumbnail_image_id: string | null;
  view_count: number;
  like_count: number;
  work_types: { name: string } | null;
  post_images: { id: string; sort_order: number }[];
};

function toWork(post: WorkRow, isLiked: boolean): Work {
  return {
    id: post.id,
    title: post.title ?? '제목 없음',
    summary: (post.content_text ?? '').replace(/\s+/g, ' ').slice(0, 100),
    workTypeId: post.work_type_id,
    workTypeName: post.work_types?.name ?? '',
    imageId: getThumbnailId(post),
    isPrivate: post.visibility === 'private',
    isPinned: post.pinned_at !== null,
    viewCount: post.view_count,
    likeCount: post.like_count,
    isLiked,
  };
}

async function toWorks(posts: WorkRow[]): Promise<Work[]> {
  const user = await getCurrentUser();
  const likedIds = await getLikedPostIds(
    posts.map((post) => post.id),
    user?.id,
  );
  return posts.map((post) => toWork(post, likedIds.has(post.id)));
}

// 별을 누른 순서대로. 비공개로 바뀐 글은 빠집니다.
export async function getPinnedWorks(ownerId: string): Promise<Work[]> {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from('posts')
    .select(WORK_COLUMNS)
    .eq('author_id', ownerId)
    .eq('status', 'published')
    .eq('visibility', 'public')
    .not('pinned_at', 'is', null)
    .order('pinned_at');
  if (error) throw new Error('대표 작업물을 불러오지 못했습니다.', { cause: error });
  return toWorks(data);
}

// 고정한 글이 없으면 최신 공개 글을 보여줍니다.
export async function getCarouselWorks(ownerId: string): Promise<Work[]> {
  const pinned = await getPinnedWorks(ownerId);
  if (pinned.length > 0) return pinned;
  const supabase = await createClient();
  const { data, error } = await supabase
    .from('posts')
    .select(WORK_COLUMNS)
    .eq('author_id', ownerId)
    .eq('status', 'published')
    .eq('visibility', 'public')
    .order('published_at', { ascending: false })
    .limit(5);
  if (error) throw new Error('작업물을 불러오지 못했습니다.', { cause: error });
  return toWorks(data);
}

type GetWorksOptions = {
  ownerId: string;
  workTypeId: number;
  hasPrivate: boolean;
  page: number;
};

export async function getWorks({ ownerId, workTypeId, hasPrivate, page }: GetWorksOptions) {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from('posts')
    .select(WORK_COLUMNS)
    .eq('author_id', ownerId)
    .eq('work_type_id', workTypeId)
    .eq('status', 'published')
    .in('visibility', hasPrivate ? ['public', 'private'] : ['public'])
    .order('published_at', { ascending: false })
    .range((page - 1) * WORKS_PER_PAGE, page * WORKS_PER_PAGE - 1);
  if (error) throw new Error('작업물을 불러오지 못했습니다.', { cause: error });
  return toWorks(data);
}

export async function getWorkTypesWithCount(ownerId: string, hasPrivate: boolean) {
  const supabase = await createClient();
  const { data: workTypes, error } = await supabase
    .from('work_types')
    .select('id, name, slug')
    .order('sort_order');
  if (error) throw new Error('작업 유형을 불러오지 못했습니다.', { cause: error });

  return Promise.all(
    workTypes.map(async (workType) => {
      const { count, error: countError } = await supabase
        .from('posts')
        .select('id', { count: 'exact', head: true })
        .eq('author_id', ownerId)
        .eq('work_type_id', workType.id)
        .eq('status', 'published')
        .in('visibility', hasPrivate ? ['public', 'private'] : ['public']);
      if (countError) throw new Error('게시글 수를 세지 못했습니다.', { cause: countError });
      return { ...workType, count: count ?? 0 };
    }),
  );
}

export type WorkTypeWithCount = Awaited<ReturnType<typeof getWorkTypesWithCount>>[number];

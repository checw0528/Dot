import 'server-only';

import { cache } from 'react';
import { io } from 'next/cache';

import { getCurrentUser } from '@/lib/auth';
import { createAdminClient } from '@/lib/supabase/admin';
import { createClient } from '@/lib/supabase/server';

import { getImageIds, type ContentNode } from './content';
import type { DraftSummary, EditablePost, PostFormOptions } from './types';

export function parsePostId(value: string | undefined) {
  return value && /^[1-9]\d{0,14}$/.test(value) ? Number(value) : null;
}

export async function getPostFormOptions(): Promise<PostFormOptions> {
  await io();
  const supabase = await createClient();
  const [categories, workTypes, tools] = await Promise.all([
    supabase.from('categories').select('id, name').order('sort_order'),
    supabase.from('work_types').select('id, name').order('sort_order'),
    supabase
      .from('tools')
      .select('id, name, category_tools(category_id)')
      .eq('is_active', true)
      .order('sort_order'),
  ]);
  const error = categories.error ?? workTypes.error ?? tools.error;
  if (error) throw new Error('글쓰기 선택 목록을 불러오지 못했습니다.', { cause: error });

  return {
    categories: categories.data ?? [],
    workTypes: workTypes.data ?? [],
    tools: (tools.data ?? []).map((tool) => ({
      id: tool.id,
      name: tool.name,
      categoryIds: tool.category_tools.map((item) => item.category_id),
    })),
  };
}

export async function getMyDrafts(userId: string): Promise<DraftSummary[]> {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from('posts')
    .select('id, title, updated_at')
    .eq('author_id', userId)
    .eq('status', 'draft')
    .order('updated_at', { ascending: false });
  if (error) throw new Error('임시저장 글을 불러오지 못했습니다.', { cause: error });
  return data.map((draft) => ({ id: draft.id, title: draft.title, updatedAt: draft.updated_at }));
}

// 작성자나 관리자가 아니면 null입니다.
export async function getEditablePost(postId: number): Promise<EditablePost | null> {
  const user = await getCurrentUser();
  if (!user) return null;
  const supabase = await createClient();
  const { data: post, error } = await supabase
    .from('posts')
    .select(
      `id, author_id, title, category_id, work_type_id, content, visibility, status, updated_at,
       thumbnail_image_id, post_tools(tool_id, custom_name),
       post_images!post_images_post_id_fkey(id, original_filename, file_size)`,
    )
    .eq('id', postId)
    .maybeSingle();
  if (error) throw new Error('게시글을 불러오지 못했습니다.', { cause: error });
  if (!post || (post.author_id !== user.id && !user.isAdmin)) return null;

  return {
    id: post.id,
    isPublished: post.status === 'published',
    updatedAt: post.updated_at,
    values: {
      title: post.title ?? '',
      categoryId: post.category_id,
      workTypeId: post.work_type_id,
      // 저장할 때 nodeSchema로 검증한 값이라 ContentNode로 봅니다.
      content: post.content as ContentNode | null,
      visibility: post.visibility === 'private' ? 'private' : 'public',
      toolIds: post.post_tools.flatMap((tool) => (tool.tool_id ? [tool.tool_id] : [])),
      customTools: post.post_tools.flatMap((tool) => (tool.custom_name ? [tool.custom_name] : [])),
      thumbnailImageId: post.thumbnail_image_id,
    },
    images: post.post_images.map((image) => ({
      id: image.id,
      name: image.original_filename,
      size: image.file_size,
    })),
  };
}

// 볼 수 없는 글이 '없는 글(404)'인지 '권한 없는 글'인지 구분할 때만 씁니다.
// RLS로는 둘을 구분할 수 없어 서버 전용 클라이언트로 있는지만 확인하고, 글 내용은 읽지 않습니다.
export const hasPost = cache(async (postId: number) => {
  await io();
  try {
    // 서버 전용 키가 없는 환경에서는 createAdminClient()가 오류를 던집니다.
    const { data, error } = await createAdminClient()
      .from('posts')
      .select('id')
      .eq('id', postId)
      .maybeSingle();
    if (error) throw error;
    return data !== null;
  } catch (error) {
    console.error('[hasPost]', error);
    return true; // 확인하지 못하면 권한 없음으로 안내합니다.
  }
});

// 댓글·좋아요는 DB가 공개 글에만 허용합니다. 등록에 실패했을 때 이유를 알려 주려고 씁니다.
export async function isPublicPost(postId: number) {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from('posts')
    .select('status, visibility')
    .eq('id', postId)
    .maybeSingle();
  if (error) {
    console.error('[isPublicPost]', error);
    return true; // 확인하지 못하면 일반 실패 문구로 안내합니다.
  }
  return data?.status === 'published' && data.visibility === 'public';
}

// generateMetadata와 화면이 함께 써도 한 번만 조회합니다. 볼 수 없는 글은 RLS가 막아 null입니다.
export const getPostDetail = cache(async (postId: number) => {
  await io();
  const supabase = await createClient();
  const [{ data: post, error }, user] = await Promise.all([
    supabase
      .from('posts')
      .select(
        `id, author_id, title, content, content_text, status, visibility, published_at, created_at,
         pinned_at, view_count, like_count, comment_count, thumbnail_image_id,
         author:profiles!posts_author_id_fkey(
           id, nickname, avatar_path, banner_path, bio, major, grade_status, desired_job, deleted_at
         ),
         categories(name), work_types(name),
         post_tools(id, custom_name, tools(name)), post_tags(tags(id, name))`,
      )
      .eq('id', postId)
      .maybeSingle(),
    getCurrentUser(),
  ]);
  if (error) throw new Error('게시글을 불러오지 못했습니다.', { cause: error });
  if (!post) return null;

  const isPublic = post.status === 'published' && post.visibility === 'public';
  const isMine = user?.id === post.author_id;
  const canManage = isMine || user?.isAdmin === true;
  if (!isPublic && !canManage) return null;

  const content = post.content as ContentNode | null; // 저장할 때 검증한 값
  return { ...post, content, imageIds: getImageIds(content), isPublic, isMine, canManage };
});

export type PostDetailData = NonNullable<Awaited<ReturnType<typeof getPostDetail>>>;

export async function getRecentPosts(authorId: string) {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from('posts')
    .select('id, title, thumbnail_image_id, post_images!post_images_post_id_fkey(id, sort_order)')
    .eq('author_id', authorId)
    .eq('status', 'published')
    .eq('visibility', 'public')
    .order('published_at', { ascending: false })
    .limit(4);
  if (error) {
    console.error('[getRecentPosts]', error);
    return [];
  }
  return data.map((post) => ({
    id: post.id,
    title: post.title ?? '',
    imageId: getThumbnailId(post),
  }));
}

export function getThumbnailId(post: {
  thumbnail_image_id: string | null;
  post_images: { id: string; sort_order: number }[];
}) {
  if (post.thumbnail_image_id) return post.thumbnail_image_id;
  return [...post.post_images].sort((a, b) => a.sort_order - b.sort_order)[0]?.id ?? null;
}

'use server';

import { revalidatePath } from 'next/cache';
import { z } from 'zod';

import { getCurrentUser } from '@/lib/auth';
import { removePostImages, removeStorageFiles } from '@/lib/post-images';
import { createClient } from '@/lib/supabase/server';

import { getContentText, getImageIds, getTags } from './content';
import { draftSchema, publishSchema, savePostSchema } from './schemas';
import type { ActionResult, PostFormValues } from './types';

const MAX_PINS_PER_WORK_TYPE = 3;
const LOGIN_REQUIRED = { ok: false, message: '로그인이 필요해요.' } as const;
const idSchema = z.number().int().positive();

type SupabaseServerClient = Awaited<ReturnType<typeof createClient>>;

// 게시글은 피드·블로그·상세에 함께 보이므로 전체 화면을 새로 불러옵니다.
function revalidatePosts() {
  revalidatePath('/', 'layout');
}

async function canManagePost(supabase: SupabaseServerClient, postId: number) {
  const { data, error } = await supabase.rpc('can_manage_post', { p_post_id: postId });
  if (error) console.error('[canManagePost]', error);
  return data === true;
}

async function insertDraft(supabase: SupabaseServerClient, authorId: string) {
  const { data, error } = await supabase
    .from('posts')
    .insert({ author_id: authorId, status: 'draft' })
    .select('id')
    .single();
  if (error) console.error('[insertDraft]', error);
  return data?.id ?? null;
}

// 이미지는 게시글에 연결해야 올릴 수 있어, 새 글에 첫 이미지를 넣을 때 빈 임시저장 글을 만듭니다.
export async function createDraftForImages(): Promise<ActionResult<{ postId: number }>> {
  const user = await getCurrentUser();
  if (!user) return LOGIN_REQUIRED;
  const postId = await insertDraft(await createClient(), user.id);
  if (!postId) return { ok: false, message: '이미지를 올릴 준비를 하지 못했어요.' };
  return { ok: true, postId };
}

async function syncTools(
  supabase: SupabaseServerClient,
  postId: number,
  { toolIds, customTools }: Pick<PostFormValues, 'toolIds' | 'customTools'>,
) {
  const { data: tools, error } = await supabase.from('tools').select('id, name');
  if (error) return error;

  // 공용 목록에 이미 있는 이름을 직접 입력했으면 공용 도구로 연결합니다.
  const toolIdByName = new Map(tools.map((tool) => [tool.name.toLowerCase(), tool.id]));
  const linkedIds = new Set(toolIds);
  const customNames = new Map<string, string>();
  customTools.forEach((name) => {
    const toolId = toolIdByName.get(name.toLowerCase());
    if (toolId) linkedIds.add(toolId);
    else customNames.set(name.toLowerCase(), name);
  });

  const removed = await supabase.from('post_tools').delete().eq('post_id', postId);
  if (removed.error) return removed.error;
  const rows = [
    ...[...linkedIds].map((toolId) => ({ post_id: postId, tool_id: toolId, custom_name: null })),
    ...[...customNames.values()].map((name) => ({
      post_id: postId,
      tool_id: null,
      custom_name: name,
    })),
  ];
  if (rows.length === 0) return null;
  return (await supabase.from('post_tools').insert(rows)).error;
}

export async function savePost(
  target: z.input<typeof savePostSchema>,
  values: PostFormValues,
): Promise<ActionResult<{ postId: number; savedAt: string }>> {
  const user = await getCurrentUser();
  if (!user) return LOGIN_REQUIRED;

  const parsedTarget = savePostSchema.safeParse(target);
  if (!parsedTarget.success) return { ok: false, message: '요청 내용을 확인해 주세요.' };
  let { postId } = parsedTarget.data;

  const supabase = await createClient();
  let previous = null;
  if (postId) {
    if (!(await canManagePost(supabase, postId))) {
      return { ok: false, message: '이 게시글을 수정할 권한이 없어요.' };
    }
    const { data, error } = await supabase
      .from('posts')
      .select('status, published_at, pinned_at, work_type_id')
      .eq('id', postId)
      .single();
    if (error) {
      console.error('[savePost] 조회', error);
      return { ok: false, message: '게시글을 불러오지 못했어요.' };
    }
    previous = data;
  }

  // 게시한 글은 임시저장으로 되돌리지 않습니다.
  const isPublished = parsedTarget.data.mode === 'publish' || previous?.status === 'published';
  const parsed = (isPublished ? publishSchema : draftSchema).safeParse(values);
  if (!parsed.success) {
    return {
      ok: false,
      message: '입력값을 확인해 주세요.',
      fieldErrors: z.flattenError(parsed.error).fieldErrors,
    };
  }
  const post = parsed.data;

  if (!postId) postId = await insertDraft(supabase, user.id);
  if (!postId) return { ok: false, message: '게시글을 저장하지 못했어요.' };

  const { data: images, error: imagesError } = await supabase
    .from('post_images')
    .select('id, storage_path')
    .eq('post_id', postId);
  if (imagesError) {
    console.error('[savePost] 이미지 조회', imagesError);
    return { ok: false, message: '이미지를 확인하지 못했어요.', postId };
  }
  const imageIds = getImageIds(post.content);
  if (imageIds.some((id) => !images.some((image) => image.id === id))) {
    return {
      ok: false,
      message: '이 글에 올리지 않은 이미지가 있어요. 지우고 다시 올려 주세요.',
      fieldErrors: { content: ['다른 글에서 복사한 이미지는 쓸 수 없어요.'] },
      postId,
    };
  }

  const toolError = await syncTools(supabase, postId, post);
  if (toolError) {
    console.error('[savePost] 도구', toolError);
    return { ok: false, message: '사용 도구를 저장하지 못했어요.', postId };
  }

  const savedAt = new Date().toISOString();
  const canKeepPin = post.visibility === 'public' && previous?.work_type_id === post.workTypeId;
  const { data: saved, error: saveError } = await supabase
    .from('posts')
    .update({
      title: post.title || null,
      category_id: post.categoryId,
      work_type_id: post.workTypeId,
      content: post.content,
      content_text: getContentText(post.content).trim() || null,
      visibility: post.visibility,
      status: isPublished ? 'published' : 'draft',
      published_at: isPublished ? (previous?.published_at ?? savedAt) : null,
      pinned_at: canKeepPin ? previous?.pinned_at : null,
      thumbnail_image_id:
        post.thumbnailImageId && imageIds.includes(post.thumbnailImageId)
          ? post.thumbnailImageId
          : null,
      updated_at: savedAt,
    })
    .eq('id', postId)
    .select('id');
  if (saveError || saved.length === 0) {
    console.error('[savePost] 저장', saveError);
    return { ok: false, message: '게시글을 저장하지 못했어요.', postId };
  }

  if (isPublished) {
    const { error } = await supabase.rpc('sync_post_tags', {
      p_post_id: postId,
      p_tag_names: getTags(post.content),
    });
    if (error) {
      console.error('[savePost] 태그', error);
      return { ok: false, message: '글은 저장했지만 태그를 저장하지 못했어요. 다시 저장해 주세요.', postId };
    }
  }

  // 본문에서 빠진 이미지는 지우고, 남은 이미지는 본문 순서대로 번호를 맞춥니다.
  await removePostImages(
    supabase,
    images.filter((image) => !imageIds.includes(image.id)),
  );
  const orders = await Promise.all(
    imageIds.map((id, index) =>
      supabase.from('post_images').update({ sort_order: index }).eq('id', id),
    ),
  );
  const orderError = orders.find((result) => result.error)?.error;
  if (orderError) console.error('[savePost] 이미지 순서', orderError);

  revalidatePosts();
  return { ok: true, postId, savedAt };
}

export async function deletePost(postId: number): Promise<ActionResult> {
  if (!idSchema.safeParse(postId).success) return { ok: false, message: '게시글을 찾지 못했어요.' };
  if (!(await getCurrentUser())) return LOGIN_REQUIRED;
  const supabase = await createClient();
  if (!(await canManagePost(supabase, postId))) {
    return { ok: false, message: '이 게시글을 삭제할 권한이 없어요.' };
  }

  const { data: images, error: imagesError } = await supabase
    .from('post_images')
    .select('storage_path')
    .eq('post_id', postId);
  if (
    imagesError ||
    !(await removeStorageFiles(
      supabase,
      images.map((image) => image.storage_path),
    ))
  ) {
    if (imagesError) console.error('[deletePost]', imagesError);
    return { ok: false, message: '이미지를 정리하지 못해 삭제를 멈췄어요. 다시 시도해 주세요.' };
  }

  // 댓글·좋아요·알림·이미지 정보는 DB의 외래 키 설정(cascade)으로 함께 지워집니다.
  const { data, error } = await supabase.from('posts').delete().eq('id', postId).select('id');
  if (error || data.length === 0) {
    console.error('[deletePost]', error);
    return { ok: false, message: '게시글을 삭제하지 못했어요.' };
  }
  revalidatePosts();
  return { ok: true };
}

export async function togglePin(postId: number): Promise<ActionResult<{ isPinned: boolean }>> {
  if (!idSchema.safeParse(postId).success) return { ok: false, message: '게시글을 찾지 못했어요.' };
  if (!(await getCurrentUser())) return LOGIN_REQUIRED;
  const supabase = await createClient();
  if (!(await canManagePost(supabase, postId))) {
    return { ok: false, message: '대표 작업물을 바꿀 권한이 없어요.' };
  }

  const { data: post, error } = await supabase
    .from('posts')
    .select('author_id, work_type_id, status, visibility, pinned_at')
    .eq('id', postId)
    .single();
  if (error) {
    console.error('[togglePin]', error);
    return { ok: false, message: '게시글을 불러오지 못했어요.' };
  }

  if (!post.pinned_at) {
    if (post.status !== 'published' || post.visibility !== 'public' || !post.work_type_id) {
      return { ok: false, message: '공개로 게시한 글만 대표 작업물로 고정할 수 있어요.' };
    }
    const { count, error: countError } = await supabase
      .from('posts')
      .select('id', { count: 'exact', head: true })
      .eq('author_id', post.author_id)
      .eq('work_type_id', post.work_type_id)
      .eq('status', 'published')
      .eq('visibility', 'public')
      .not('pinned_at', 'is', null);
    if (countError) {
      console.error('[togglePin]', countError);
      return { ok: false, message: '대표 작업물을 확인하지 못했어요.' };
    }
    if ((count ?? 0) >= MAX_PINS_PER_WORK_TYPE) {
      return {
        ok: false,
        message: `작업 유형마다 최대 ${MAX_PINS_PER_WORK_TYPE}개까지 고정할 수 있어요.`,
      };
    }
  }

  const isPinned = !post.pinned_at;
  const { error: updateError } = await supabase
    .from('posts')
    .update({ pinned_at: isPinned ? new Date().toISOString() : null })
    .eq('id', postId);
  if (updateError) {
    console.error('[togglePin]', updateError);
    return { ok: false, message: '대표 작업물을 바꾸지 못했어요.' };
  }
  revalidatePosts();
  return { ok: true, isPinned };
}

export async function countPostView(postId: number): Promise<number | null> {
  if (!idSchema.safeParse(postId).success) return null;
  const supabase = await createClient();
  const { data, error } = await supabase.rpc('increment_post_view_count', { p_post_id: postId });
  if (error) console.error('[countPostView]', error);
  return data;
}

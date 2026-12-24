'use server';

import { revalidatePath } from 'next/cache';

import { commentSchema } from '@/components/comment/schemas';
import { createAdminClient } from '@/lib/supabase/admin';

import { requireAdmin } from './require-admin';
import { idSchema, visibilitySchema } from './schemas';

import type { ActionResult } from '@/components/auth/types';

const ADMIN_ONLY: ActionResult = { ok: false, message: '관리자만 할 수 있어요.' };
const INVALID_INPUT: ActionResult = { ok: false, message: '입력값을 확인해 주세요.' };
const POST_IMAGES_BUCKET = 'post-images';

export async function changePostVisibility(
  postId: number,
  visibility: 'public' | 'private',
): Promise<ActionResult> {
  const admin = await requireAdmin();
  if (!admin) return ADMIN_ONLY;

  const id = idSchema.safeParse(postId);
  const nextVisibility = visibilitySchema.safeParse(visibility);
  if (!id.success || !nextVisibility.success) return INVALID_INPUT;

  const { data, error } = await admin.supabase
    .from('posts')
    .update({ visibility: nextVisibility.data })
    .eq('id', id.data)
    .select('id');
  if (error || data.length === 0) {
    console.error('[changePostVisibility]', error ?? '수정된 게시글이 없음');
    return { ok: false, message: '공개 상태를 바꾸지 못했어요. 잠시 후 다시 시도해 주세요.' };
  }

  revalidatePath('/admin', 'layout');
  return { ok: true };
}

export async function deletePost(postId: number): Promise<ActionResult> {
  const admin = await requireAdmin();
  if (!admin) return ADMIN_ONLY;

  const id = idSchema.safeParse(postId);
  if (!id.success) return INVALID_INPUT;

  const { data: images, error: imagesError } = await admin.supabase
    .from('post_images')
    .select('storage_path')
    .eq('post_id', id.data);
  if (imagesError) console.error('[deletePost] 이미지 목록 조회 실패', imagesError);

  const { data, error } = await admin.supabase
    .from('posts')
    .delete()
    .eq('id', id.data)
    .select('id');
  if (error || data.length === 0) {
    console.error('[deletePost]', error ?? '삭제된 게시글이 없음');
    return { ok: false, message: '게시글을 삭제하지 못했어요. 잠시 후 다시 시도해 주세요.' };
  }

  await removePostImages((images ?? []).map(({ storage_path }) => storage_path));
  revalidatePath('/admin', 'layout');
  return { ok: true };
}

export async function updateComment(commentId: number, content: string): Promise<ActionResult> {
  const admin = await requireAdmin();
  if (!admin) return ADMIN_ONLY;

  const id = idSchema.safeParse(commentId);
  const parsed = commentSchema.safeParse(content);
  if (!id.success) return INVALID_INPUT;
  if (!parsed.success) return { ok: false, message: parsed.error.issues[0].message };

  const { data, error } = await admin.supabase
    .from('comments')
    .update({ content: parsed.data })
    .eq('id', id.data)
    .eq('is_deleted', false)
    .select('id');
  if (error || data.length === 0) {
    console.error('[updateComment]', error ?? '수정된 댓글이 없음');
    return { ok: false, message: '댓글을 수정하지 못했어요. 잠시 후 다시 시도해 주세요.' };
  }

  revalidatePath('/admin', 'layout');
  return { ok: true };
}

export async function deleteComment(commentId: number): Promise<ActionResult> {
  const admin = await requireAdmin();
  if (!admin) return ADMIN_ONLY;

  const id = idSchema.safeParse(commentId);
  if (!id.success) return INVALID_INPUT;

  const { error } = await admin.supabase.rpc('delete_comment_safely', { p_comment_id: id.data });
  if (error) {
    console.error('[deleteComment]', error);
    return { ok: false, message: '댓글을 삭제하지 못했어요. 잠시 후 다시 시도해 주세요.' };
  }

  revalidatePath('/admin', 'layout');
  return { ok: true };
}

// post-images는 서버 전용 버킷이라 관리자 클라이언트로 지운다. 실패해도 글은 이미 삭제됐으므로 기록만 남긴다
async function removePostImages(paths: string[]) {
  if (paths.length === 0) return;
  try {
    const { error } = await createAdminClient().storage.from(POST_IMAGES_BUCKET).remove(paths);
    if (error) console.error('[removePostImages]', error);
  } catch (error) {
    console.error('[removePostImages]', error);
  }
}

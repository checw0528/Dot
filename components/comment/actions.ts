'use server';

import { revalidatePath } from 'next/cache';
import { z } from 'zod';

import { isPublicPost } from '@/components/post/queries';
import type { ActionResult } from '@/components/post/types';
import { getCurrentUser } from '@/lib/auth';
import { createClient } from '@/lib/supabase/server';

import { getCommentError } from './schemas';

const LOGIN_REQUIRED = { ok: false, message: '로그인이 필요해요.' } as const;
const NOT_FOUND = { ok: false, message: '댓글을 찾지 못했어요.' } as const;
const idSchema = z.number().int().positive();

// 댓글 수는 피드·블로그에도 보이므로 전체 화면을 새로 불러옵니다.
function revalidateComments() {
  revalidatePath('/', 'layout');
}

export async function createComment(
  postId: number,
  content: string,
  parentId: number | null,
): Promise<ActionResult> {
  if (!idSchema.safeParse(postId).success || !idSchema.nullable().safeParse(parentId).success) {
    return NOT_FOUND;
  }
  const contentError = getCommentError(content);
  if (contentError) return { ok: false, message: contentError };
  const user = await getCurrentUser();
  if (!user) return LOGIN_REQUIRED;

  const supabase = await createClient();
  if (parentId) {
    const { data: parent, error } = await supabase
      .from('comments')
      .select('post_id, parent_id, is_deleted')
      .eq('id', parentId)
      .maybeSingle();
    if (error) console.error('[createComment]', error);
    // 답글은 1단계까지만 달 수 있습니다.
    if (!parent || parent.post_id !== postId || parent.parent_id || parent.is_deleted) {
      return { ok: false, message: '이 댓글에는 답글을 달 수 없어요.' };
    }
  }

  const { error } = await supabase
    .from('comments')
    .insert({ post_id: postId, author_id: user.id, parent_id: parentId, content: content.trim() });
  if (error) {
    console.error('[createComment]', error);
    if (!(await isPublicPost(postId))) {
      return { ok: false, message: '공개된 게시글에만 댓글을 달 수 있어요.' };
    }
    return { ok: false, message: '댓글을 등록하지 못했어요. 다시 시도해 주세요.' };
  }
  revalidateComments();
  return { ok: true };
}

async function getManageError(commentId: number): Promise<ActionResult | null> {
  if (!idSchema.safeParse(commentId).success) return NOT_FOUND;
  const user = await getCurrentUser();
  if (!user) return LOGIN_REQUIRED;
  const supabase = await createClient();
  const { data: comment, error } = await supabase
    .from('comments')
    .select('author_id, is_deleted')
    .eq('id', commentId)
    .maybeSingle();
  if (error) console.error('[getManageError]', error);
  if (!comment || comment.is_deleted) return NOT_FOUND;
  if (comment.author_id !== user.id && !user.isAdmin) {
    return { ok: false, message: '내가 쓴 댓글만 바꿀 수 있어요.' };
  }
  return null;
}

export async function updateComment(commentId: number, content: string): Promise<ActionResult> {
  const contentError = getCommentError(content);
  if (contentError) return { ok: false, message: contentError };
  const manageError = await getManageError(commentId);
  if (manageError) return manageError;

  const supabase = await createClient();
  // '수정됨' 표시(is_edited, edited_at)는 DB가 채웁니다.
  const { data, error } = await supabase
    .from('comments')
    .update({ content: content.trim() })
    .eq('id', commentId)
    .select('id');
  if (error || data.length === 0) {
    console.error('[updateComment]', error);
    return { ok: false, message: '댓글을 수정하지 못했어요. 다시 시도해 주세요.' };
  }
  revalidateComments();
  return { ok: true };
}

export async function deleteComment(commentId: number): Promise<ActionResult> {
  const manageError = await getManageError(commentId);
  if (manageError) return manageError;

  // 답글이 있으면 '삭제된 댓글'로 남기고, 없으면 완전히 지우는 DB 함수입니다.
  const supabase = await createClient();
  const { error } = await supabase.rpc('delete_comment_safely', { p_comment_id: commentId });
  if (error) {
    console.error('[deleteComment]', error);
    return { ok: false, message: '댓글을 삭제하지 못했어요. 다시 시도해 주세요.' };
  }
  revalidateComments();
  return { ok: true };
}

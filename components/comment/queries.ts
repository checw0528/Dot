import 'server-only';

import { createClient } from '@/lib/supabase/server';
import type { CurrentUser } from '@/lib/auth';

export type CommentData = {
  id: number;
  parentId: number | null;
  authorName: string;
  content: string;
  createdAt: string;
  isDeleted: boolean;
  isEdited: boolean;
  isMine: boolean;
  canManage: boolean;
};
export type CommentThread = CommentData & { replies: CommentData[] };

export async function getComments(
  postId: number,
  user: CurrentUser | null,
): Promise<CommentThread[]> {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from('comments')
    .select(
      `id, parent_id, author_id, content, created_at, is_deleted, is_edited,
       author:profiles!comments_author_id_fkey(nickname, deleted_at)`,
    )
    .eq('post_id', postId)
    .order('created_at')
    .order('id');
  if (error) throw new Error('댓글을 불러오지 못했습니다.', { cause: error });

  const comments = data.map((comment): CommentData => {
    const isMine = comment.author_id === user?.id;
    return {
      id: comment.id,
      parentId: comment.parent_id,
      authorName:
        comment.author?.deleted_at || !comment.author?.nickname
          ? '탈퇴한 사용자'
          : comment.author.nickname,
      // 삭제된 댓글의 원래 내용은 브라우저로 보내지 않습니다.
      content: comment.is_deleted ? '' : comment.content,
      createdAt: comment.created_at,
      isDeleted: comment.is_deleted,
      isEdited: comment.is_edited,
      isMine,
      canManage: !comment.is_deleted && (isMine || user?.isAdmin === true),
    };
  });
  return comments
    .filter((comment) => comment.parentId === null)
    .map((comment) => ({
      ...comment,
      replies: comments.filter((reply) => reply.parentId === comment.id),
    }));
}

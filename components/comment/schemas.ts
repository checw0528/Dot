import { z } from 'zod';

export const MAX_COMMENT_LENGTH = 500;

export const commentSchema = z
  .string()
  .trim()
  .min(1, { error: '댓글을 입력해 주세요.' })
  .max(MAX_COMMENT_LENGTH, { error: `댓글은 ${MAX_COMMENT_LENGTH}자까지 쓸 수 있어요.` });

export function getCommentError(content: string) {
  const parsed = commentSchema.safeParse(content);
  return parsed.success ? null : parsed.error.issues[0].message;
}

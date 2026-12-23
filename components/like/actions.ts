'use server';

import { revalidatePath } from 'next/cache';
import { z } from 'zod';

import { isPublicPost } from '@/components/post/queries';
import type { ActionResult } from '@/components/post/types';
import { getCurrentUser } from '@/lib/auth';
import { createClient } from '@/lib/supabase/server';

const likeSchema = z.object({ postId: z.number().int().positive(), isLiked: z.boolean() });
const DUPLICATE_KEY = '23505';

// 뒤집기 대신 원하는 상태를 받아, 여러 번 눌러도 결과가 어긋나지 않게 합니다.
export async function setLike(postId: number, isLiked: boolean): Promise<ActionResult> {
  if (!likeSchema.safeParse({ postId, isLiked }).success) {
    return { ok: false, message: '게시글을 찾지 못했어요.' };
  }
  const user = await getCurrentUser();
  if (!user) return { ok: false, message: '로그인이 필요해요.' };

  const supabase = await createClient();
  const { error } = isLiked
    ? await supabase.from('likes').insert({ post_id: postId, user_id: user.id })
    : await supabase.from('likes').delete().eq('post_id', postId).eq('user_id', user.id);
  if (error && error.code !== DUPLICATE_KEY) {
    console.error('[setLike]', error);
    if (isLiked && !(await isPublicPost(postId))) {
      return { ok: false, message: '공개된 게시글에만 좋아요를 누를 수 있어요.' };
    }
    return { ok: false, message: '좋아요를 바꾸지 못했어요. 다시 시도해 주세요.' };
  }
  revalidatePath('/', 'layout');
  return { ok: true };
}

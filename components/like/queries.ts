import 'server-only';

import { createClient } from '@/lib/supabase/server';

// 목록 카드에서 내가 좋아요를 누른 글을 표시할 때 씁니다.
export async function getLikedPostIds(postIds: number[], userId: string | undefined) {
  if (!userId || postIds.length === 0) return new Set<number>();
  const supabase = await createClient();
  const { data, error } = await supabase
    .from('likes')
    .select('post_id')
    .eq('user_id', userId)
    .in('post_id', postIds);
  if (error) console.error('[getLikedPostIds]', error);
  return new Set(data?.map((like) => like.post_id));
}

export async function getIsLiked(postId: number, userId: string | undefined) {
  if (!userId) return false;
  const supabase = await createClient();
  const { data, error } = await supabase
    .from('likes')
    .select('post_id')
    .eq('post_id', postId)
    .eq('user_id', userId)
    .maybeSingle();
  if (error) console.error('[getIsLiked]', error);
  return Boolean(data);
}

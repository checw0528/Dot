import { AdminLoadError } from '@/components/admin/AdminLoadError';

import { LikedPosts } from './LikedPosts';
import { getMyLikedPosts } from './queries';

type MyLikedPostsProps = {
  page: number;
  getHref: (page: number) => string;
  isTab?: boolean;
};

export async function MyLikedPosts({ page, getHref, isTab }: MyLikedPostsProps) {
  const likedPosts = await getMyLikedPosts(page);
  if (!likedPosts) return <AdminLoadError label="좋아요한 게시물" />;

  return <LikedPosts likedPosts={likedPosts} getHref={getHref} isTab={isTab} />;
}

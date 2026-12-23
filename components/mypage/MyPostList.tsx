import { AdminLoadError } from '@/components/admin/AdminLoadError';

import { MyPosts } from './MyPosts';
import { getMyPosts } from './queries';

type MyPostListProps = {
  page: number;
  getHref: (page: number) => string;
};

export async function MyPostList({ page, getHref }: MyPostListProps) {
  const posts = await getMyPosts(page);
  if (!posts) return <AdminLoadError label="내 게시글" />;

  return <MyPosts posts={posts} getHref={getHref} />;
}

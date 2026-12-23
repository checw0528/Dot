import { AdminLoadError } from '@/components/admin/AdminLoadError';

import { MyComments } from './MyComments';
import { getMyComments } from './queries';

type MyCommentListProps = {
  page: number;
  getHref: (page: number) => string;
};

export async function MyCommentList({ page, getHref }: MyCommentListProps) {
  const comments = await getMyComments(page);
  if (!comments) return <AdminLoadError label="댓글 목록" />;

  return <MyComments comments={comments} getHref={getHref} />;
}

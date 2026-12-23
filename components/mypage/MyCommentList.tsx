import { AdminLoadError } from '@/components/admin/AdminLoadError';

import { MyComments } from './MyComments';
import { getMyComments } from './queries';

type MyCommentListProps = {
  page: number;
  getHref: (page: number) => string;
  isTab?: boolean;
};

export async function MyCommentList({ page, getHref, isTab }: MyCommentListProps) {
  const comments = await getMyComments(page);
  if (!comments) return <AdminLoadError label="댓글 목록" />;

  return <MyComments comments={comments} getHref={getHref} isTab={isTab} />;
}

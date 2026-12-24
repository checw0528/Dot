import { redirect } from 'next/navigation';

import { AdminGate } from '@/components/admin/AdminGate';
import { AdminListPage } from '@/components/admin/AdminListPage';
import { CommentSection } from '@/components/admin/CommentSection';
import { getAdminComments, getCommentPage } from '@/components/admin/queries';
import { ScrollToHash } from '@/components/admin/ScrollToHash';
import { getCommentHref, toCommentId, toPage } from '@/components/admin/search-params';
import { ROUTES } from '@/lib/routes';

import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: '댓글 관리',
  description: '모든 댓글과 답글을 관리해요.',
};

type AdminCommentsPageProps = {
  searchParams: Promise<{ page?: string; comment?: string }>;
};

export default function AdminCommentsPage({ searchParams }: AdminCommentsPageProps) {
  return (
    <AdminGate>
      <AdminListPage currentHref={ROUTES.adminComments}>
        <CommentsWithPage searchParams={searchParams} />
      </AdminListPage>
    </AdminGate>
  );
}

async function CommentsWithPage({ searchParams }: AdminCommentsPageProps) {
  const { page: pageParam, comment } = await searchParams;
  const commentId = toCommentId(comment); // 검색 결과에서 고른 댓글
  // 찾은 페이지를 주소에 남겨 둔다. 그 댓글을 지운 뒤에도 보던 페이지에 머문다
  if (commentId && !pageParam) {
    redirect(getCommentHref(commentId, await getCommentPage(commentId)));
  }

  const page = toPage(pageParam);
  const comments = await getAdminComments(page);

  return (
    <>
      <CommentSection
        comments={comments}
        selectedId={commentId}
        page={page}
        getHref={(nextPage) => `${ROUTES.adminComments}?page=${nextPage}`}
      />
      <ScrollToHash selectedId={commentId} />
    </>
  );
}

import { redirect } from 'next/navigation';

import { AdminDashboard } from '@/components/admin/AdminDashboard';
import { AdminGate } from '@/components/admin/AdminGate';
import { getCommentPage } from '@/components/admin/queries';
import { getCommentHref, toCommentId, toPage } from '@/components/admin/search-params';
import { getTodayInKorea } from '@/components/schedule/calendar';

import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: '관리자 대시보드',
  description: '회원, 게시글, 댓글을 한눈에 보고 관리해요.',
};

type AdminPageProps = {
  searchParams: Promise<{ users?: string; posts?: string; comments?: string; comment?: string }>;
};

export default function AdminPage({ searchParams }: AdminPageProps) {
  return (
    <AdminGate>
      <DashboardWithPages searchParams={searchParams} />
    </AdminGate>
  );
}

async function DashboardWithPages({ searchParams }: AdminPageProps) {
  const { users, posts, comments, comment } = await searchParams;
  const commentId = toCommentId(comment); // 검색 결과에서 고른 댓글
  // 찾은 페이지를 주소에 남겨 둔다. 그 댓글을 지운 뒤에도 보던 페이지에 머문다
  if (commentId && !comments) {
    redirect(getCommentHref(commentId, await getCommentPage(commentId)));
  }

  return (
    <AdminDashboard
      pages={{
        users: toPage(users),
        posts: toPage(posts),
        comments: toPage(comments),
      }}
      selectedCommentId={commentId}
      today={getTodayInKorea()}
    />
  );
}

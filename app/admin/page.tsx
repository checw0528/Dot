import { AdminDashboard } from '@/components/admin/AdminDashboard';
import { AdminGate } from '@/components/admin/AdminGate';
import { toPage } from '@/components/admin/search-params';
import { getTodayInKorea } from '@/components/schedule/calendar';

import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: '관리자 대시보드',
  description: '회원, 게시글, 댓글을 한눈에 보고 관리해요.',
};

type AdminPageProps = {
  searchParams: Promise<{ users?: string; posts?: string; comments?: string }>;
};

export default function AdminPage({ searchParams }: AdminPageProps) {
  return (
    <AdminGate>
      <DashboardWithPages searchParams={searchParams} />
    </AdminGate>
  );
}

async function DashboardWithPages({ searchParams }: AdminPageProps) {
  const { users, posts, comments } = await searchParams;

  return (
    <AdminDashboard
      pages={{
        users: toPage(users),
        posts: toPage(posts),
        comments: toPage(comments),
      }}
      today={getTodayInKorea()}
    />
  );
}

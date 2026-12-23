import { AdminDashboard } from '@/components/admin/AdminDashboard';
import { AdminGate } from '@/components/admin/AdminGate';
import { toPage } from '@/components/admin/search-params';
import { getTodayInKorea } from '@/components/schedule/calendar';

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
      pages={{ users: toPage(users), posts: toPage(posts), comments: toPage(comments) }}
      today={getTodayInKorea()}
    />
  );
}

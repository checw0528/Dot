import { AdminGate } from '@/components/admin/AdminGate';
import { AdminListPage } from '@/components/admin/AdminListPage';
import { getAdminStats, getAdminUsers } from '@/components/admin/queries';
import { toPage } from '@/components/admin/search-params';
import { UserSection } from '@/components/admin/UserSection';
import { getTodayInKorea } from '@/components/schedule/calendar';
import { ROUTES } from '@/lib/routes';

import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: '회원 관리',
  description: '회원 목록을 보고 권한과 이용 정지를 관리해요.',
};

type AdminUsersPageProps = {
  searchParams: Promise<{ page?: string }>;
};

export default function AdminUsersPage({ searchParams }: AdminUsersPageProps) {
  return (
    <AdminGate>
      <AdminListPage currentHref={ROUTES.adminUsers}>
        <UsersWithPage searchParams={searchParams} />
      </AdminListPage>
    </AdminGate>
  );
}

async function UsersWithPage({ searchParams }: AdminUsersPageProps) {
  const page = toPage((await searchParams).page);
  const [stats, users] = await Promise.all([getAdminStats(), getAdminUsers(page)]);

  return (
    <UserSection
      users={users}
      suspendedCount={stats?.suspendedUsers}
      page={page}
      today={getTodayInKorea()}
      getHref={(nextPage) => `${ROUTES.adminUsers}?page=${nextPage}`}
    />
  );
}

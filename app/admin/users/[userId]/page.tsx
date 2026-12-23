import { Suspense } from 'react';
import { notFound } from 'next/navigation';

import { MOCK_USERS } from '@/components/admin/mock-data';
import { UserGrowth } from '@/components/admin/UserGrowth';

type AdminUserPageProps = {
  params: Promise<{ userId: string }>;
};

export default function AdminUserPage({ params }: AdminUserPageProps) {
  return (
    <Suspense>
      <UserGrowthById params={params} />
    </Suspense>
  );
}

async function UserGrowthById({ params }: AdminUserPageProps) {
  const { userId } = await params;
  const user = MOCK_USERS.find(({ id }) => id === userId);
  if (!user) notFound();

  return <UserGrowth userName={user.name} />;
}

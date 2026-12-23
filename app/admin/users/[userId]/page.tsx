import { notFound } from 'next/navigation';

import { AdminGate } from '@/components/admin/AdminGate';
import { getAdminUserName } from '@/components/admin/queries';
import { userIdSchema } from '@/components/admin/schemas';
import { UserGrowth } from '@/components/admin/UserGrowth';

type AdminUserPageProps = {
  params: Promise<{ userId: string }>;
};

export default function AdminUserPage({ params }: AdminUserPageProps) {
  return (
    <AdminGate>
      <UserGrowthById params={params} />
    </AdminGate>
  );
}

async function UserGrowthById({ params }: AdminUserPageProps) {
  const { userId } = await params;
  const userName = userIdSchema.safeParse(userId).success ? await getAdminUserName(userId) : null;
  if (!userName) notFound();

  return <UserGrowth userId={userId} userName={userName} />;
}

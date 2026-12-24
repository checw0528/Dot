import { notFound } from 'next/navigation';

import { AdminGate } from '@/components/admin/AdminGate';
import { getUserProfile } from '@/components/admin/queries';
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
  const profile = userIdSchema.safeParse(userId).success ? await getUserProfile(userId) : null;
  if (!profile) notFound();

  return <UserGrowth profile={profile} />;
}

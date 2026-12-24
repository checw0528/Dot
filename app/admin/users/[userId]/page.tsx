import { notFound } from 'next/navigation';

import { AdminGate } from '@/components/admin/AdminGate';
import { getUserProfile } from '@/components/admin/queries';
import { userIdSchema } from '@/components/admin/schemas';
import { UserGrowth } from '@/components/admin/UserGrowth';

import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: '회원 상세',
  description: '회원의 프로필, 성장 기록, 일정을 확인하고 수정해요.',
};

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

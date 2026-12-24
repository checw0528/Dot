import { Suspense } from 'react';
import { connection } from 'next/server';

import { Forbidden } from '@/components/common/Forbidden';

import { AdminLoading } from './AdminLoading';
import { AdminToastProvider } from './AdminToastProvider';
import { requireAdmin } from './require-admin';

import type { ReactNode } from 'react';

type AdminGateProps = {
  children: ReactNode;
};

// 관리자에게만 안의 화면을 보여준다. 관리자가 아니면 children은 만들어지지도 않는다
export function AdminGate({ children }: AdminGateProps) {
  return (
    <Suspense fallback={<AdminLoading />}>
      <AdminOnly>{children}</AdminOnly>
    </Suspense>
  );
}

async function AdminOnly({ children }: AdminGateProps) {
  await connection();
  const admin = await requireAdmin();
  if (!admin) return <Forbidden />;

  return <AdminToastProvider>{children}</AdminToastProvider>;
}

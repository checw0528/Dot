import { Suspense } from 'react';
import { redirect } from 'next/navigation';
import { connection } from 'next/server';

import { getResetSession } from '@/components/auth/reset-session';
import { ResetPasswordForm } from '@/components/auth/ResetPasswordForm';
import { ROUTES } from '@/lib/routes';
import { createClient } from '@/lib/supabase/server';

import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: '새 비밀번호 설정',
  description: '새로 사용할 비밀번호를 설정해요.',
};

export default function ResetPasswordPage() {
  return (
    <Suspense>
      <ResetPasswordWithSession />
    </Suspense>
  );
}

async function ResetPasswordWithSession() {
  await connection();
  const session = await getResetSession(await createClient());
  if (session.status !== 'ready') {
    redirect(session.status === 'none' ? ROUTES.forgotPassword : ROUTES.password);
  }

  return <ResetPasswordForm email={session.email} />;
}

import { Suspense } from 'react';
import { redirect } from 'next/navigation';
import { connection } from 'next/server';

import { ROUTES } from '@/components/auth/auth-routes';
import { getResetSession } from '@/components/auth/reset-session';
import { ResetPasswordForm } from '@/components/auth/ResetPasswordForm';
import { createClient } from '@/lib/supabase/server';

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
    redirect(session.status === 'none' ? ROUTES.forgotPassword : ROUTES.passwordChange);
  }

  return <ResetPasswordForm email={session.email} />;
}

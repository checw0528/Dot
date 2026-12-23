import { Suspense } from 'react';

import { LoginForm } from '@/components/auth/LoginForm';
import { WithdrawnToast } from '@/components/auth/WithdrawnToast';

type LoginPageProps = {
  searchParams: Promise<{ withdrawn?: string }>;
};

export default function LoginPage({ searchParams }: LoginPageProps) {
  return (
    <>
      <LoginForm />
      <Suspense>
        <WithdrawnNotice searchParams={searchParams} />
      </Suspense>
    </>
  );
}

// 회원탈퇴를 마치고 온 사람에게만 완료 알림을 보여준다
async function WithdrawnNotice({ searchParams }: LoginPageProps) {
  const { withdrawn } = await searchParams;
  return withdrawn === 'true' ? <WithdrawnToast /> : null;
}

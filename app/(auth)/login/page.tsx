import { Suspense } from 'react';

import { LoginForm } from '@/components/auth/LoginForm';
import { LoginToast } from '@/components/auth/LoginToast';
import { WithdrawnToast } from '@/components/auth/WithdrawnToast';

type LoginPageProps = {
  searchParams: Promise<{ withdrawn?: string; reset?: string; error?: string }>;
};

export default function LoginPage({ searchParams }: LoginPageProps) {
  return (
    <>
      <LoginForm />
      <Suspense>
        <LoginNotice searchParams={searchParams} />
      </Suspense>
    </>
  );
}

// 회원탈퇴나 비밀번호 재설정을 마치고 온 사람, 메일 링크가 만료된 사람에게 알림을 보여준다
async function LoginNotice({ searchParams }: LoginPageProps) {
  const { withdrawn, reset, error } = await searchParams;
  if (withdrawn === 'true') return <WithdrawnToast />;
  if (reset === 'true') return <LoginToast message="새 비밀번호로 로그인해 주세요." />;
  if (error === 'auth_callback') {
    return <LoginToast message="링크가 만료됐어요. 메일을 다시 받아 주세요." />;
  }
  return null;
}

import { Suspense } from 'react';

import { MyPage } from '@/components/mypage/MyPage';
import { PasswordChangeModal } from '@/components/mypage/PasswordChangeModal';
import { getMyProfile } from '@/components/mypage/queries';
import { ResetOnHide } from '@/components/mypage/ResetOnHide';

import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: '비밀번호 변경',
  description: '현재 비밀번호를 확인하고 새 비밀번호로 바꿔요.',
};

export default function PasswordPage() {
  return (
    <>
      <MyPage />
      <Suspense>
        <PasswordChangeModalWithEmail />
      </Suspense>
    </>
  );
}

async function PasswordChangeModalWithEmail() {
  const { email } = await getMyProfile();
  return (
    <ResetOnHide>
      <PasswordChangeModal email={email} />
    </ResetOnHide>
  );
}

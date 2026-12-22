import { Suspense } from 'react';

import { MyPage } from '@/components/mypage/MyPage';
import { PasswordChangeModal } from '@/components/mypage/PasswordChangeModal';
import { getMyProfile } from '@/components/mypage/queries';
import { ResetOnHide } from '@/components/mypage/ResetOnHide';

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

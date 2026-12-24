import { MyPage } from '@/components/mypage/MyPage';
import { ResetOnHide } from '@/components/mypage/ResetOnHide';
import { WithdrawModal } from '@/components/mypage/WithdrawModal';

import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: '회원탈퇴',
  description: '탈퇴 전 안내를 확인하고 계정을 삭제해요.',
};

export default function WithdrawPage() {
  return (
    <>
      <MyPage />
      <ResetOnHide>
        <WithdrawModal />
      </ResetOnHide>
    </>
  );
}

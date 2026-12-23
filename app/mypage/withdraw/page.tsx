import { MyPage } from '@/components/mypage/MyPage';
import { ResetOnHide } from '@/components/mypage/ResetOnHide';
import { WithdrawModal } from '@/components/mypage/WithdrawModal';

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

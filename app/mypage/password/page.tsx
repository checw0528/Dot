import { MOCK_PROFILE } from '@/components/mypage/mock-data';
import { MyPage } from '@/components/mypage/MyPage';
import { PasswordChangeModal } from '@/components/mypage/PasswordChangeModal';

export default function PasswordPage() {
  return (
    <>
      <MyPage />
      <PasswordChangeModal email={MOCK_PROFILE.email} />
    </>
  );
}

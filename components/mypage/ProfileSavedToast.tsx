'use client';

import { useRouter } from 'next/navigation';

import { Toast } from '@/components/common/Toast';

import { ROUTES } from './mypage-routes';

export function ProfileSavedToast() {
  const router = useRouter();

  // 다 사라지면 주소에서 saved=profile을 지워서 새로고침해도 다시 뜨지 않게 한다
  const handleDone = () => {
    router.replace(ROUTES.mypage, { scroll: false });
  };

  return <Toast message="프로필을 저장했어요." onDone={handleDone} />;
}

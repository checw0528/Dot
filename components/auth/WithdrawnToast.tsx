'use client';

import { useRouter } from 'next/navigation';

import { Toast } from '@/components/common/Toast';

import { ROUTES } from './auth-routes';

export function WithdrawnToast() {
  const router = useRouter();

  // 다 사라지면 주소에서 withdrawn=true를 지워서 새로고침해도 다시 뜨지 않게 한다
  const handleDone = () => {
    router.replace(ROUTES.login, { scroll: false });
  };

  return <Toast message="회원탈퇴가 완료됐어요." onDone={handleDone} />;
}

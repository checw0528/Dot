'use client';

import { useRouter } from 'next/navigation';

import { Toast } from '@/components/common/Toast';

import { ROUTES } from './mypage-routes';

export function PasswordChangedToast() {
  const router = useRouter();

  // 다 사라지면 주소에서 changed=password를 지워서 새로고침해도 다시 뜨지 않게 한다
  const handleDone = () => {
    router.replace(`${ROUTES.profile}?tab=account`, { scroll: false });
  };

  return (
    <Toast
      message="비밀번호를 변경했어요."
      onDone={handleDone}
      className="sticky bottom-(--space-sm) mx-auto mt-auto w-full"
    />
  );
}

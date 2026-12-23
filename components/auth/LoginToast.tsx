'use client';

import { useRouter } from 'next/navigation';

import { Toast } from '@/components/common/Toast';

import { ROUTES } from './auth-routes';

type LoginToastProps = {
  message: string;
};

// 다른 화면에서 로그인 화면으로 보냈을 때 그 이유를 알려 준다
export function LoginToast({ message }: LoginToastProps) {
  const router = useRouter();

  // 다 사라지면 주소의 쿼리를 지워서 새로고침해도 다시 뜨지 않게 한다
  const handleDone = () => {
    router.replace(ROUTES.login, { scroll: false });
  };

  return <Toast message={message} onDone={handleDone} />;
}

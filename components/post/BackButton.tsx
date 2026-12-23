'use client';

import type { ReactNode } from 'react';
import { useRouter } from 'next/navigation';

import { ROUTES } from '@/lib/routes';

type BackButtonProps = { className?: string; children: ReactNode };

// 보던 목록의 페이지·필터가 유지되도록 뒤로 갑니다. 주소로 바로 들어왔으면 피드로 갑니다.
export function BackButton({ className, children }: BackButtonProps) {
  const router = useRouter();
  const handleClick = () => {
    if (window.history.length > 1) router.back();
    else router.push(ROUTES.feed);
  };

  return (
    <button type="button" aria-label="뒤로 가기" className={className} onClick={handleClick}>
      {children}
    </button>
  );
}

import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';

import { ROUTES } from '@/lib/routes';

// 마이페이지에서 들어가는 화면들의 '돌아가기' 버튼. 모양을 똑같이 맞춘다
export function BackToMyPageLink() {
  return (
    <Link
      href={ROUTES.mypage}
      className="flex h-12 shrink-0 items-center justify-center gap-1.5 rounded-(--radius-sm) bg-(--bg-strong) px-(--space-md) text-(length:--fs-body-sub) leading-5 font-bold text-(--text-inverse) max-sm:w-full"
    >
      <ArrowLeft className="size-4" />
      마이페이지로 돌아가기
    </Link>
  );
}

import { Suspense } from 'react';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';

import { MonthlyPostCount } from './MonthlyPostCount';
import { ROUTES } from './mypage-routes';

export function GrowthCard() {
  return (
    <section className="flex flex-col gap-(--space-sm) rounded-lg bg-(--bg-strong) p-(--space-md) text-(--text-inverse)">
      <header className="flex items-center justify-between">
        <h2 className="text-(length:--fs-h3) leading-7 font-medium">성장 기록</h2>
        <Suspense>
          <MonthlyPostCount />
        </Suspense>
      </header>
      <p className="text-(length:--fs-body-sub) leading-5.5 text-(--bg-sub)">
        월별 작업량, 분야별 비중을 한눈에 확인
        <br />해 보세요.
      </p>
      <Link
        href={ROUTES.growth}
        className="flex h-9 items-center justify-center gap-1 rounded-(--radius-sm) bg-(--point-purple) text-(length:--fs-body-sub) leading-5 font-bold"
      >
        성장 기록 가기
        <ArrowRight className="size-4" />
      </Link>
    </section>
  );
}

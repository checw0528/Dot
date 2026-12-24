import type { Metadata } from 'next';
import Link from 'next/link';
import { Suspense } from 'react';
import { ArrowLeft } from 'lucide-react';

import { MySchedule } from '@/components/schedule/MySchedule';
import { ROUTES } from '@/lib/routes';

export const metadata: Metadata = {
  title: '취업 준비 일정',
  description: '취업 준비 일정 캘린더 및 마감 임박 일정 관리',
};

export default function MySchedulePage() {
  return (
    <main className="page flex flex-col gap-(--space-md) pt-(--space-md)!">
      <header className="flex flex-wrap items-center justify-between gap-(--space-sm)">
        <div>
          <h1 className="type-heading">취업 준비 일정</h1>
          <p className="type-body text-(--text-sub)">
            날짜를 놓치지 않게 공모전·자격증·면접 일정을 한눈에 관리해 보세요.
          </p>
        </div>
        <Link
          href={ROUTES.mypage}
          className="flex h-12 shrink-0 items-center justify-center gap-1.5 rounded-(--radius-sm) bg-(--bg-strong) px-(--space-md) text-(length:--fs-body-sub) leading-5 font-bold text-(--text-inverse) max-sm:w-full"
        >
          <ArrowLeft className="size-4" />
          마이페이지로 돌아가기
        </Link>
      </header>

      <Suspense fallback={<div className="min-h-190 rounded-(--radius-md) bg-(--bg-sub)" />}>
        <MySchedule />
      </Suspense>
    </main>
  );
}

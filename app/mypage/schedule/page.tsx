import type { Metadata } from 'next';
import Link from 'next/link';
import { Suspense } from 'react';

import { MyScheduleCalendar } from '@/components/schedule/MyScheduleCalendar';
import { MyUpcomingSchedules } from '@/components/schedule/MyUpcomingSchedules';
import { ROUTES } from '@/lib/routes';

export const metadata: Metadata = {
  title: '취업 준비 일정',
  description: '취업 준비 일정 캘린더 및 마감 임박 일정 관리',
};

export default function MySchedulePage() {
  return (
    <main className="page flex flex-col gap-(--space-md) py-(--space-md)">
      <header className="flex items-center justify-between gap-(--space-sm)">
        <div>
          <h1 className="type-heading">취업 준비 일정</h1>
          <p className="type-body text-(--text-sub)">
            공모전·자격증·면접·기타 일정을 캘린더에서 관리할 수 있어요.
          </p>
        </div>
        <Link
          href={ROUTES.mypage}
          className="rounded-(--radius-sm) border border-(--border-default) px-(--space-sm) py-(--space-xs) text-(length:--fs-body-sub) text-(--text-default)"
        >
          마이페이지로 돌아가기
        </Link>
      </header>

      <div className="grid grid-cols-1 gap-(--space-md) xl:grid-cols-[minmax(0,1fr)_360px]">
        <Suspense fallback={<div className="min-h-124 rounded-(--radius-md) bg-(--bg-sub)" />}>
          <MyScheduleCalendar />
        </Suspense>
        <Suspense fallback={<div className="min-h-60 rounded-(--radius-md) bg-(--bg-sub)" />}>
          <MyUpcomingSchedules />
        </Suspense>
      </div>
    </main>
  );
}

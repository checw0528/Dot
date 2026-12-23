import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';

import { MOCK_SCHEDULES, MOCK_TODAY } from '@/components/schedule/mock-data';
import { ScheduleCalendar } from '@/components/schedule/ScheduleCalendar';

import { ROUTES } from './admin-routes';
import { BeforeAfterSection } from './BeforeAfterSection';
import { TimelineSection } from './TimelineSection';
import { UserSchedules } from './UserSchedules';

type UserGrowthProps = {
  userName: string;
};

export function UserGrowth({ userName }: UserGrowthProps) {
  return (
    <main className="mx-auto flex w-full max-w-321.5 flex-col gap-8 px-(--page-padding-x) pt-(--space-sm) pb-(--space-xl)">
      <header className="flex flex-wrap items-end justify-between gap-(--space-xs) border-b border-(--border-default) pb-(--space-xs) text-(length:--fs-body-sub) leading-5.5">
        <div className="flex flex-col gap-1">
          <div className="flex flex-wrap gap-1 text-(--text-sub)">
            <p className="rounded-sm border border-(--border-default) px-(--space-xs) py-0.5 font-medium">
              개인 성장 기록
            </p>
            <p className="rounded-sm border border-(--border-default) px-(--space-xs) py-0.5">
              총 38건의 작업물 · 최근 2026.12.01
            </p>
          </div>
          <h1 className="text-(length:--fs-h2) leading-9 font-medium">{userName} 님의 성장 기록</h1>
          <p className="text-(--text-sub)">
            내 작업물 통계, Before & After 비교, 활동 타임라인과 성장 흐름을 한눈에 확인하세요.
          </p>
        </div>
        <Link
          href={ROUTES.admin}
          className="flex h-9.5 items-center gap-1 rounded-(--radius-sm) border border-(--border-default) px-3.5 font-medium"
        >
          <ArrowLeft className="size-3.5" />
          나가기
        </Link>
      </header>

      {/* TODO: 성장 기록(담당: 김이안)과 회원 일정을 연결하면 이 안내를 지운다 */}
      <p className="rounded-(--radius-sm) bg-(--bg-sub) p-(--space-sm) text-(length:--fs-body-sub) leading-5.5 text-(--text-sub)">
        아래 성장 기록과 일정은 아직 예시 데이터예요. 이 회원의 실제 기록이 아니에요.
      </p>

      <BeforeAfterSection />
      <TimelineSection />

      <div className="grid gap-(--space-lg) xl:grid-cols-2">
        <ScheduleCalendar isMock schedules={MOCK_SCHEDULES} today={MOCK_TODAY} />
        <UserSchedules schedules={MOCK_SCHEDULES} today={MOCK_TODAY} />
      </div>
    </main>
  );
}

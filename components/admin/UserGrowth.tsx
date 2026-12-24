import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';

import { ResetOnHide } from '@/components/mypage/ResetOnHide';
import { getTodayInKorea } from '@/components/schedule/calendar';
import { ScheduleCalendar } from '@/components/schedule/ScheduleCalendar';
import { ROUTES } from '@/lib/routes';

import { AdminLoadError } from './AdminLoadError';
import { BeforeAfterSection } from './BeforeAfterSection';
import { toDotDate } from './growth';
import { getUserGrowth, getUserSchedules } from './queries';
import { deleteUserSchedule, saveUserSchedule } from './schedule-actions';
import { TimelineSection } from './TimelineSection';
import { UserProfile } from './UserProfile';
import { UserSchedules } from './UserSchedules';

import type { ProfileInfo } from '@/components/mypage/types';

type UserGrowthProps = {
  profile: ProfileInfo;
};

export async function UserGrowth({ profile }: UserGrowthProps) {
  const userId = profile.id;
  const [growth, schedules] = await Promise.all([getUserGrowth(userId), getUserSchedules(userId)]);
  const today = getTodayInKorea();
  const latestPost = growth?.posts.at(-1);
  const scheduleActions = {
    saveAction: saveUserSchedule.bind(null, userId),
    deleteAction: deleteUserSchedule.bind(null, userId),
  };

  return (
    <main className="mx-auto flex w-full max-w-321.5 flex-col gap-8 px-(--page-padding-x) pt-(--space-sm) pb-(--space-xl)">
      <header className="flex flex-wrap items-end justify-between gap-(--space-xs) border-b border-(--border-default) pb-(--space-xs) text-(length:--fs-body-sub) leading-5.5">
        <div className="flex flex-col gap-1">
          <div className="flex flex-wrap gap-1 text-(--text-sub)">
            <p className="rounded-sm border border-(--border-default) px-(--space-xs) py-0.5 font-medium">
              개인 성장 기록
            </p>
            {growth && (
              <p className="rounded-sm border border-(--border-default) px-(--space-xs) py-0.5">
                총 {growth.posts.length}건의 작업물
                {latestPost && ` · 최근 ${toDotDate(latestPost.date)}`}
              </p>
            )}
          </div>
          <h1 className="text-(length:--fs-h2) leading-9 font-medium">
            {profile.nickname} 님의 성장 기록
          </h1>
          <p className="text-(--text-sub)">
            작업물 통계, Before & After 비교, 활동 타임라인과 성장 흐름을 한눈에 확인하세요.
          </p>
        </div>
        <Link
          href={ROUTES.adminUsers}
          className="flex h-9.5 items-center gap-1 rounded-(--radius-sm) border border-(--border-default) px-3.5 font-medium"
        >
          <ArrowLeft className="size-3.5" />
          나가기
        </Link>
      </header>

      <UserProfile profile={profile} />

      {growth ? (
        <>
          <ResetOnHide>
            <BeforeAfterSection userId={userId} comparisons={growth.comparisons} today={today} />
          </ResetOnHide>
          <TimelineSection posts={growth.posts} today={today} />
        </>
      ) : (
        <AdminLoadError label="성장 기록" />
      )}

      {schedules ? (
        <div className="grid grid-cols-1 gap-(--space-lg) xl:grid-cols-2">
          <ScheduleCalendar schedules={schedules} today={today} {...scheduleActions} />
          <UserSchedules schedules={schedules} today={today} {...scheduleActions} />
        </div>
      ) : (
        <AdminLoadError label="일정" />
      )}
    </main>
  );
}

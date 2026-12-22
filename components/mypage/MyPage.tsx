import { Suspense } from 'react';

import { MOCK_SCHEDULES, MOCK_TODAY } from '@/components/schedule/mock-data';
import { ScheduleCalendar } from '@/components/schedule/ScheduleCalendar';
import { UpcomingSchedules } from '@/components/schedule/UpcomingSchedules';

import { GrowthCard } from './GrowthCard';
import { LikedPosts } from './LikedPosts';
import { MOCK_COMMENTS, MOCK_LIKED_POSTS } from './mock-data';
import { MyComments } from './MyComments';
import { MyProfileCard } from './MyProfileCard';
import { StickyColumn } from './StickyColumn';

import type { LikedPost } from './types';

type MyPageProps = {
  likedPosts?: LikedPost[];
};

export function MyPage({ likedPosts = MOCK_LIKED_POSTS }: MyPageProps) {
  return (
    <main className="page">
      <h1 className="sr-only">마이페이지</h1>
      {/* 좁은 화면에서는 두 칸을 풀어서(contents) 한 줄로 쌓고, order로 순서를 정한다 */}
      <div className="row-bottom mt-0! max-xl:grid-cols-1! max-xl:gap-(--column-gap-top)!">
        <div className="max-xl:contents">
          <div className="row-top grid-cols-[334px_minmax(0,1fr)]! pr-0.75 max-xl:order-1 max-xl:grid-cols-1! max-xl:pr-0">
            <Suspense
              fallback={<div className="min-h-124 border-(--border-default) xl:border-r" />}
            >
              <MyProfileCard />
            </Suspense>
            <ScheduleCalendar schedules={MOCK_SCHEDULES} today={MOCK_TODAY} />
          </div>
          <div className="mt-(--section-gap) max-xl:order-3 max-xl:mt-3">
            <LikedPosts posts={likedPosts} />
          </div>
        </div>

        <StickyColumn className="max-xl:contents">
          <div className="flex min-h-124 flex-col gap-(--space-md) pl-px max-xl:order-2 max-xl:min-h-0 max-xl:pl-0">
            <GrowthCard />
            <UpcomingSchedules schedules={MOCK_SCHEDULES} today={MOCK_TODAY} />
          </div>
          <div className="mt-(--section-gap) max-xl:order-4 max-xl:mt-0">
            <MyComments comments={MOCK_COMMENTS} />
          </div>
        </StickyColumn>
      </div>
    </main>
  );
}

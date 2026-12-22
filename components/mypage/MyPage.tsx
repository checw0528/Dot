import { MOCK_SCHEDULES, MOCK_TODAY } from '@/components/schedule/mock-data';
import { ScheduleCalendar } from '@/components/schedule/ScheduleCalendar';
import { UpcomingSchedules } from '@/components/schedule/UpcomingSchedules';

import { GrowthCard } from './GrowthCard';
import { LikedPosts } from './LikedPosts';
import { MOCK_COMMENTS, MOCK_LIKED_POSTS, MOCK_PROFILE } from './mock-data';
import { MyComments } from './MyComments';
import { ProfileCard } from './ProfileCard';

import type { LikedPost } from './types';

type MyPageProps = {
  likedPosts?: LikedPost[];
};

export function MyPage({ likedPosts = MOCK_LIKED_POSTS }: MyPageProps) {
  return (
    <main className="page mx-auto w-full max-w-360">
      <h1 className="sr-only">마이페이지</h1>
      <div className="row-top max-xl:grid-cols-1!">
        <ProfileCard profile={MOCK_PROFILE} />
        <ScheduleCalendar schedules={MOCK_SCHEDULES} today={MOCK_TODAY} />
        <div className="flex flex-col gap-(--space-md)">
          <GrowthCard />
          <UpcomingSchedules schedules={MOCK_SCHEDULES} today={MOCK_TODAY} />
        </div>
      </div>
      <div className="row-bottom max-xl:grid-cols-1!">
        <LikedPosts posts={likedPosts} />
        <MyComments comments={MOCK_COMMENTS} />
      </div>
    </main>
  );
}

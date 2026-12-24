import { Suspense } from 'react';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';

import { MyScheduleCalendar } from '@/components/schedule/MyScheduleCalendar';
import { MyUpcomingSchedules } from '@/components/schedule/MyUpcomingSchedules';
import { ROUTES } from '@/lib/routes';

import { GrowthCard } from './GrowthCard';
import { MyCommentList } from './MyCommentList';
import { MyLikedPosts } from './MyLikedPosts';
import { MyProfileCard } from './MyProfileCard';
import { StickyColumn } from './StickyColumn';

export type MyPagePages = { likes: number; comments: number };

type MyPageProps = {
  pages?: MyPagePages; // 프로필 설정처럼 모달 뒤에 깔릴 때는 첫 페이지를 보여준다
};

const FIRST_PAGES: MyPagePages = { likes: 1, comments: 1 };

export function MyPage({ pages = FIRST_PAGES }: MyPageProps) {
  // 한 목록의 페이지를 넘겨도 다른 목록의 페이지는 그대로 둔다
  const getHref = (section: keyof MyPagePages) => (page: number) => {
    const next = { ...pages, [section]: page };
    const query = new URLSearchParams({
      likes: String(next.likes),
      comments: String(next.comments),
    });
    return `${ROUTES.mypage}?${query}`;
  };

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
            <Suspense fallback={<div className="min-h-124" />}>
              <MyScheduleCalendar />
            </Suspense>
          </div>
          <div className="mt-(--section-gap) max-xl:order-3 max-xl:mt-3">
            <Suspense fallback={<div className="min-h-150" />}>
              <MyLikedPosts page={pages.likes} getHref={getHref('likes')} />
            </Suspense>
          </div>
        </div>

        <StickyColumn className="max-xl:contents">
          <div className="flex min-h-124 flex-col gap-(--space-md) pl-px max-xl:order-2 max-xl:min-h-0 max-xl:pt-(--space-sm) max-xl:pl-0">
            {/* 한 줄로 쌓일 때는 달력 바로 아래에 다가오는 일정이 오도록 성장 기록을 뒤로 보낸다 */}
            <div className="max-xl:order-last">
              <GrowthCard />
            </div>
            <Suspense>
              <MyUpcomingSchedules />
            </Suspense>
            <Link
              href={ROUTES.schedule}
              className="flex h-12 items-center justify-center gap-1.5 rounded-(--radius-sm) bg-(--bg-strong) text-(length:--fs-body-sub) leading-5 font-bold text-(--text-inverse)"
            >
              일정 화면 가기
              <ArrowRight className="size-4" />
            </Link>
          </div>
          <div className="mt-(--section-gap) max-xl:order-4 max-xl:mt-0">
            <Suspense fallback={<div className="min-h-124" />}>
              <MyCommentList page={pages.comments} getHref={getHref('comments')} />
            </Suspense>
          </div>
        </StickyColumn>
      </div>
    </main>
  );
}

import type { Metadata } from 'next';
import { Suspense } from 'react';

import { toPage } from '@/components/admin/search-params';
import { toActivityTab } from '@/components/mypage/activity-tab';
import { BackToMyPageLink } from '@/components/mypage/BackToMyPageLink';
import { MyActivity } from '@/components/mypage/MyActivity';

export const metadata: Metadata = {
  title: '내 활동 내역',
  description: '내 게시글, 좋아요한 게시물, 내가 쓴 댓글을 확인해요.',
};

type MyActivityPageProps = {
  searchParams: Promise<{ tab?: string; page?: string }>;
};

export default function MyActivityPage({ searchParams }: MyActivityPageProps) {
  return (
    <main className="page flex flex-col gap-(--space-md) pt-(--space-md)!">
      <header className="flex flex-wrap items-center justify-between gap-(--space-sm)">
        <h1 className="type-heading">내 활동 내역</h1>
        <BackToMyPageLink />
      </header>
      <Suspense fallback={<div className="min-h-100" />}>
        <ActivityWithParams searchParams={searchParams} />
      </Suspense>
    </main>
  );
}

async function ActivityWithParams({ searchParams }: MyActivityPageProps) {
  const { tab, page } = await searchParams;
  return <MyActivity tab={toActivityTab(tab)} page={toPage(page)} />;
}

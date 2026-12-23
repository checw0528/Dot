import type { Metadata } from 'next';
import Link from 'next/link';
import { Suspense } from 'react';

import { toPage } from '@/components/admin/search-params';
import { toActivityTab } from '@/components/mypage/activity-tab';
import { MyActivity } from '@/components/mypage/MyActivity';
import { ROUTES } from '@/lib/routes';

export const metadata: Metadata = {
  title: '내 활동 내역',
  description: '내 게시글, 좋아요한 게시물, 내가 쓴 댓글을 확인합니다.',
};

type MyActivityPageProps = {
  searchParams: Promise<{ tab?: string; page?: string }>;
};

export default function MyActivityPage({ searchParams }: MyActivityPageProps) {
  return (
    <main className="page flex flex-col gap-(--space-md) pt-(--space-md)!">
      <header className="flex items-center justify-between gap-(--space-sm)">
        <h1 className="type-heading">내 활동 내역</h1>
        <Link
          href={ROUTES.mypage}
          className="rounded-(--radius-sm) border border-(--border-default) px-(--space-sm) py-(--space-xs) text-(length:--fs-body-sub) text-(--text-default)"
        >
          마이페이지로 돌아가기
        </Link>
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

import type { Metadata } from 'next';
import Link from 'next/link';
import { Suspense } from 'react';

import { ROUTES } from '@/lib/routes';

export const metadata: Metadata = {
  title: '내 활동 내역',
  description: '내 게시글, 좋아요한 게시물, 내가 쓴 댓글을 확인합니다.',
};

type ActivityTab = 'posts' | 'likes' | 'comments';

const TABS: { key: ActivityTab; label: string }[] = [
  { key: 'posts', label: '내 게시글' },
  { key: 'likes', label: '좋아요한 게시물' },
  { key: 'comments', label: '내가 쓴 댓글' },
];

function resolveTab(rawTab: string | string[] | undefined): ActivityTab {
  if (rawTab === 'likes' || rawTab === 'comments') return rawTab;
  return 'posts';
}

async function ActivityContent({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const params = await searchParams;
  const activeTab = resolveTab(params.tab);
  const activeLabel = TABS.find((tab) => tab.key === activeTab)?.label ?? '내 게시글';

  return (
    <section className="flex flex-col gap-(--space-md)">
      <nav aria-label="내 활동 탭" className="flex gap-(--space-sm) border-b border-(--border-default)">
        {TABS.map((tab) => {
          const isActive = tab.key === activeTab;
          return (
            <Link
              key={tab.key}
              href={ROUTES.activity(tab.key)}
              aria-current={isActive ? 'page' : undefined}
              className={`border-b-2 pb-(--space-xs) text-(length:--fs-body-sub) font-medium ${
                isActive
                  ? 'border-(--button-primary) text-(--text-default)'
                  : 'border-transparent text-(--text-muted)'
              }`}
            >
              {tab.label}
            </Link>
          );
        })}
      </nav>

      <div className="flex min-h-48 flex-col items-center justify-center gap-(--space-xs) rounded-(--radius-md) border border-(--border-default) p-(--space-md) text-center">
        <p className="type-subheading">{activeLabel}</p>
        <p className="type-body text-(--text-sub)">
          상세 목록 화면을 준비 중입니다. 마이페이지에서 최근 활동 내역을 먼저 확인할 수 있어요.
        </p>
        <Link
          href={ROUTES.mypage}
          className="mt-(--space-xs) rounded-(--radius-sm) bg-(--button-primary) px-(--space-md) py-(--space-xs) text-(length:--fs-body-sub) text-(--text-inverse)"
        >
          마이페이지로 이동
        </Link>
      </div>
    </section>
  );
}

export default function MyActivityPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  return (
    <main className="page flex flex-col gap-(--space-md) py-(--space-md)">
      <header className="flex items-center justify-between gap-(--space-sm)">
        <h1 className="type-heading">내 활동 내역</h1>
        <Link
          href={ROUTES.mypage}
          className="rounded-(--radius-sm) border border-(--border-default) px-(--space-sm) py-(--space-xs) text-(length:--fs-body-sub) text-(--text-default)"
        >
          마이페이지로 돌아가기
        </Link>
      </header>
      <Suspense fallback={<div className="min-h-48 rounded-(--radius-md) bg-(--bg-sub)" />}>
        <ActivityContent searchParams={searchParams} />
      </Suspense>
    </main>
  );
}

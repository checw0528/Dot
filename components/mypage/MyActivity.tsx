import { Suspense } from 'react';
import Link from 'next/link';
import { clsx } from 'clsx';

import { ROUTES } from '@/lib/routes';

import { ACTIVITY_TABS } from './activity-tab';
import { MyCommentList } from './MyCommentList';
import { MyLikedPosts } from './MyLikedPosts';
import { MyPostList } from './MyPostList';

import type { ActivityTab } from './activity-tab';

type MyActivityProps = {
  tab: ActivityTab;
  page: number;
};

const TAB_LISTS = { posts: MyPostList, likes: MyLikedPosts, comments: MyCommentList };

export function MyActivity({ tab, page }: MyActivityProps) {
  const TabList = TAB_LISTS[tab];

  return (
    <div className="flex flex-col gap-(--space-md)">
      <nav
        aria-label="내 활동 탭"
        className="flex gap-(--space-sm) border-b border-(--border-default)"
      >
        {ACTIVITY_TABS.map(({ key, label }) => (
          <Link
            key={key}
            href={ROUTES.activity(key)}
            aria-current={key === tab ? 'page' : undefined}
            className={clsx(
              'border-b-2 pb-(--space-xs) text-(length:--fs-body-sub) font-medium',
              key === tab
                ? 'border-(--button-primary) text-(--text-default)'
                : 'border-transparent text-(--text-muted)',
            )}
          >
            {label}
          </Link>
        ))}
      </nav>
      <Suspense key={`${tab}-${page}`} fallback={<div className="min-h-100" />}>
        <TabList page={page} getHref={(nextPage) => `${ROUTES.activity(tab)}&page=${nextPage}`} />
      </Suspense>
    </div>
  );
}

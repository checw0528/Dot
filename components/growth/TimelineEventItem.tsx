import Link from 'next/link';

import { ROUTES } from '@/lib/routes';

import { formatDots } from './growth-dates';

import type { GrowthPost } from './types';

type TimelineEventItemProps = {
  post: GrowthPost;
};

// 홀수 번째 카드는 선 위에, 짝수 번째 카드는 선 아래에 놓인다.
export function TimelineEventItem({ post }: TimelineEventItemProps) {
  const { id, date, title, workType, isPublic, description } = post;

  return (
    <li className="group relative h-50 w-56.5 shrink-0 px-1">
      <span className="absolute inset-x-0 top-1/2 border-t border-(--text-muted) group-first:left-1/2 group-last:right-1/2" />
      <span className="absolute top-1/2 left-1/2 h-6 -translate-x-1/2 -translate-y-full border-l border-(--text-muted) group-even:translate-y-0" />
      <span className="absolute top-1/2 left-1/2 size-2 -translate-1/2 rounded-full bg-(--button-primary) group-first:hidden" />
      <span className="type-caption absolute top-1/2 left-1/2 hidden h-5 -translate-1/2 items-center rounded-full bg-(--button-primary) px-(--space-xs) text-(--text-inverse) group-first:flex">
        {Number(date.slice(5, 7))}월
      </span>

      <Link
        href={ROUTES.post(id)}
        data-private={!isPublic || undefined}
        className="peer absolute inset-x-1 top-0 flex h-19.5 flex-col justify-center rounded-(--radius-sm) border border-(--text-muted) bg-(--bg-sub) px-(--space-xs) text-left group-even:top-auto group-even:bottom-0 data-private:border-(--point-purple) data-private:bg-(--point-purple) data-private:text-(--text-inverse)"
      >
        <span className="type-caption flex w-full items-center justify-between">
          {formatDots(date)}
          <span className="rounded-(--radius-sm) border border-(--text-muted) bg-(--bg-default) px-1 text-(--text-default)">
            {workType}
          </span>
        </span>
        <span className="mt-0.5 w-full truncate text-(length:--fs-body-sub) leading-5.5 font-medium tracking-tight">
          {title}
        </span>
        <span className="type-caption">
          {isPublic ? '공개' : '비공개'} · {workType}
        </span>
      </Link>
      <span className="type-caption pointer-events-none invisible absolute top-0 left-1/2 z-10 -translate-x-1/2 -translate-y-full rounded-(--radius-sm) bg-(--bg-strong) px-(--space-xs) py-1 whitespace-nowrap text-(--text-inverse) group-even:top-auto group-even:bottom-19.5 group-even:translate-y-0 peer-hover:visible peer-focus-visible:visible">
        게시글: {formatDots(date)}
        <br />
        {description || title}
      </span>
    </li>
  );
}

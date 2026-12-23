import { clsx } from 'clsx';

import { toDotDate } from './growth';

import type { GrowthPost } from './types';

type MilestoneItemProps = {
  post: GrowthPost;
  isAbove: boolean; // 가로줄 위쪽에 놓을지 여부 (넓은 화면)
  monthLabel?: string; // 점 대신 보여줄 달 이름
};

export function MilestoneItem({ post, isAbove, monthLabel }: MilestoneItemProps) {
  return (
    <li className="group/item relative min-w-0 xl:h-54">
      <span className="absolute top-1/2 right-0 left-0 h-0.5 -translate-y-1/2 bg-(--point-purple) group-first/item:left-1/2 group-last/item:right-1/2 max-xl:hidden" />
      <span
        className={clsx(
          'absolute left-1/2 h-3 w-0.5 -translate-x-1/2 bg-(--point-purple) max-xl:hidden',
          isAbove ? 'bottom-1/2' : 'top-1/2',
        )}
      />
      <span
        className={clsx(
          'absolute top-1/2 left-1/2 -translate-1/2 rounded-(--radius-pill) bg-(--button-primary) max-xl:hidden',
          monthLabel
            ? 'px-(--space-xs) py-0.5 whitespace-nowrap text-(--text-inverse)'
            : 'size-2.5 border border-(--bg-default)',
        )}
      >
        {monthLabel}
      </span>

      <div
        tabIndex={0}
        className={clsx(
          'group/card flex flex-col gap-0.5 rounded-lg border border-(--point-purple) bg-(--bg-sub) p-(--space-xs) xl:absolute xl:inset-x-1',
          isAbove ? 'xl:bottom-30' : 'xl:top-30',
        )}
      >
        <p className="flex items-center justify-between text-(--text-sub)">
          {toDotDate(post.date)}
          <span className="truncate rounded-lg border border-(--point-purple) bg-(--bg-default) px-1 text-(--text-default)">
            {post.workType}
          </span>
        </p>
        <p className="truncate text-(length:--fs-body-sub) leading-5.5">{post.title}</p>
        <p className="truncate text-(--text-sub)">
          {post.isPublic ? '공개' : '비공개'} · {post.category}
        </p>
        <p
          role="tooltip"
          className="invisible absolute bottom-full left-0 z-10 w-max max-w-60 rounded-lg bg-(--bg-strong) px-2.5 py-1.5 break-words text-(--text-inverse) group-hover/card:visible group-focus/card:visible"
        >
          게시글: {toDotDate(post.date)}
          <br />
          {post.title}
        </p>
      </div>
    </li>
  );
}

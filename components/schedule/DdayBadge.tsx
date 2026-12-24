import { clsx } from 'clsx';

import { getDdayLabel } from './calendar';

type DdayBadgeProps = {
  daysLeft: number;
  isCompleted?: boolean;
};

export function DdayBadge({ daysLeft, isCompleted = false }: DdayBadgeProps) {
  return (
    <span
      className={clsx(
        'inline-flex h-5 shrink-0 items-center rounded-(--radius-pill) border px-1 text-(length:--fs-caption) leading-4 font-medium whitespace-nowrap sm:px-1.5',
        isCompleted && 'border-(--border-default) bg-(--bg-default) text-(--text-sub)',
        !isCompleted &&
          daysLeft === 0 &&
          'border-(--bg-strong) bg-(--bg-strong) text-(--text-inverse)',
        !isCompleted &&
          daysLeft === 1 &&
          'border-(--text-muted) bg-(--text-muted) text-(--text-inverse)',
        !isCompleted &&
          daysLeft !== 0 &&
          daysLeft !== 1 &&
          'border-(--point-purple) bg-(--bg-sub) text-(--text-default)',
      )}
    >
      {isCompleted ? '완료' : getDdayLabel(daysLeft)}
    </span>
  );
}

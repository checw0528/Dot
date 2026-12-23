import { clsx } from 'clsx';

type DdayBadgeProps = {
  daysLeft: number;
  isCompleted?: boolean;
};

export function DdayBadge({ daysLeft, isCompleted = false }: DdayBadgeProps) {
  let label = daysLeft > 0 ? `D-${daysLeft}` : `D+${-daysLeft}`;
  if (daysLeft === 0) label = 'D-Day';
  if (isCompleted) label = '완료';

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
      {label}
    </span>
  );
}

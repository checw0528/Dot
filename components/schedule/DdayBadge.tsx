import { clsx } from 'clsx';

type DdayBadgeProps = {
  daysLeft: number;
};

export function DdayBadge({ daysLeft }: DdayBadgeProps) {
  const label = daysLeft === 0 ? 'D-Day' : daysLeft > 0 ? `D-${daysLeft}` : `D+${-daysLeft}`;

  return (
    <span
      className={clsx(
        'inline-flex h-5 shrink-0 items-center rounded-(--radius-pill) border px-1 text-(length:--fs-caption) leading-4 font-medium whitespace-nowrap sm:px-1.5',
        daysLeft === 0 && 'border-(--bg-strong) bg-(--bg-strong) text-(--text-inverse)',
        daysLeft === 1 && 'border-(--text-muted) bg-(--text-muted) text-(--text-inverse)',
        daysLeft !== 0 &&
          daysLeft !== 1 &&
          'border-(--point-purple) bg-(--bg-sub) text-(--text-default)',
      )}
    >
      {label}
    </span>
  );
}

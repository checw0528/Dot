import { clsx } from 'clsx';

import { MonthlyChart } from './MonthlyChart';
import { ShareChart } from './ShareChart';

import type { GrowthSnapshotData } from './types';

type GrowthSnapshotProps = {
  snapshot: GrowthSnapshotData;
  maxCount: number;
  isAfter?: boolean;
};

export function GrowthSnapshot({ snapshot, maxCount, isAfter = false }: GrowthSnapshotProps) {
  return (
    <div className="flex w-full max-w-129 flex-col gap-1 p-(--space-xs)">
      <h3 className="flex items-center justify-between text-(length:--fs-caption) leading-4 font-medium">
        {snapshot.label}
        <span
          className={clsx(
            'rounded-lg border px-(--space-xs) py-0.5',
            isAfter
              ? 'border-(--point-purple) bg-(--bg-sub)'
              : 'border-(--border-default) text-(--text-sub)',
          )}
        >
          {snapshot.badge}
        </span>
      </h3>
      <div className="flex gap-(--space-xs) max-sm:flex-col">
        <MonthlyChart counts={snapshot.monthlyCounts} maxCount={maxCount} isHighlighted={isAfter} />
        <ShareChart shares={snapshot.shares} />
      </div>
    </div>
  );
}

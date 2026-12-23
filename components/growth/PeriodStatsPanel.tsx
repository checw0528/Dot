import { formatRange } from './growth-dates';
import { GrowthBadge } from './GrowthBadge';
import { MonthlyCountChart } from './MonthlyCountChart';
import { WorkTypeRatioList } from './WorkTypeRatioList';

import type { PeriodStats } from './types';

type PeriodStatsPanelProps = {
  label: string;
  stats: PeriodStats;
  maxCount: number;
  badge: string;
  isHighlighted?: boolean;
  isDimmed?: boolean;
};

export function PeriodStatsPanel({
  label,
  stats,
  maxCount,
  badge,
  isHighlighted = false,
  isDimmed = false,
}: PeriodStatsPanelProps) {
  return (
    <div
      data-dimmed={isDimmed || undefined}
      className="flex flex-col px-(--space-xs) lg:min-h-55 lg:first:pr-1 lg:last:pl-(--space-md) *:transition-opacity *:duration-300 data-dimmed:*:opacity-35"
    >
      <div className="flex items-center justify-between">
        <h3 className="type-caption">
          {label} · {formatRange(stats)}
        </h3>
        <GrowthBadge tone={isHighlighted ? 'outline' : 'plain'}>{badge}</GrowthBadge>
      </div>
      <div className="mt-(--space-xs) grid flex-1 gap-(--space-md) px-(--space-xs) sm:grid-cols-2">
        <MonthlyCountChart
          monthlyCounts={stats.monthlyCounts}
          totalCount={stats.totalCount}
          maxCount={maxCount}
          isHighlighted={isHighlighted}
        />
        <WorkTypeRatioList ratios={stats.workTypeRatios} />
      </div>
    </div>
  );
}

import { formatDots } from './growth-dates';

import type { MonthlyCount } from './types';

const MAX_BAR_HEIGHT_REM = 2.5;

type MonthlyCountChartProps = {
  monthlyCounts: MonthlyCount[];
  totalCount: number;
  maxCount: number;
  isHighlighted: boolean;
};

export function MonthlyCountChart({
  monthlyCounts,
  totalCount,
  maxCount,
  isHighlighted,
}: MonthlyCountChartProps) {
  return (
    <div className="flex flex-col">
      <div className="flex items-center justify-between">
        <h4 className="text-(length:--fs-h3) leading-7 font-medium tracking-tight">
          월별 작업물 개수
        </h4>
        <span className="type-caption text-(--text-sub)">건수</span>
      </div>
      {/* After의 막대는 최근 달로 갈수록 진해진다. */}
      <ol
        data-highlighted={isHighlighted || undefined}
        className="group mt-auto flex items-end gap-1.5 border-b-2 border-transparent pt-(--space-md) data-highlighted:border-(--border-default)"
      >
        {monthlyCounts.map(({ month, count }) => (
          <li
            key={month}
            title={`${formatDots(month)} ${count}건`}
            aria-label={`${formatDots(month)} ${count}건`}
            className="flex-1 text-center"
          >
            <span className="type-caption" aria-hidden>
              {count}
            </span>
            <div
              style={{ height: `${(count / maxCount) * MAX_BAR_HEIGHT_REM}rem` }}
              className="rounded-t-(--radius-sm) bg-(--border-default) group-data-highlighted:bg-(--point-purple) in-[li:last-child]:group-data-highlighted:bg-(--button-primary) in-[li:nth-last-child(2)]:group-data-highlighted:bg-(--point-purple-dark)"
            />
          </li>
        ))}
      </ol>
      <p className="type-caption mt-(--space-sm)">해당 기간 총 {totalCount}건 등록</p>
    </div>
  );
}

import { Info } from 'lucide-react';

import { GrowthSnapshot } from './GrowthSnapshot';

import type { GrowthComparison } from './types';

type ComparisonStatsProps = {
  comparison: GrowthComparison;
};

export function ComparisonStats({ comparison }: ComparisonStatsProps) {
  const { period, before, after, summary } = comparison;
  const maxCount = Math.max(
    ...[...before.monthlyCounts, ...after.monthlyCounts].map(({ count }) => count),
  );

  return (
    <div className="flex flex-col gap-(--space-xs) rounded-(--radius-md) border border-(--border-default) p-(--space-sm) font-medium">
      <div className="flex flex-wrap items-center justify-between gap-(--space-xs) px-(--space-xs)">
        <p className="flex items-start gap-1.5">
          <Info className="mt-0.75 size-4 shrink-0" />
          현재 설정된 기간({period})의 작업물 변화와 분야별 비중을 한눈에 비교해요.
        </p>
        <p className="rounded-lg border border-(--border-default) px-(--space-xs) py-0.5 text-(length:--fs-caption) leading-4 text-(--text-sub)">
          설정 기간 기준
        </p>
      </div>
      <div className="flex justify-between max-xl:flex-col max-xl:items-center max-xl:gap-(--space-sm)">
        <GrowthSnapshot snapshot={before} maxCount={maxCount} />
        <div className="border-(--text-default) max-xl:w-full max-xl:border-t xl:border-l" />
        <GrowthSnapshot snapshot={after} maxCount={maxCount} isAfter />
      </div>
      <p className="rounded-lg bg-(--bg-sub) px-(--space-xs) py-1.5 break-words whitespace-pre-line">
        변화 요약: {summary}
      </p>
    </div>
  );
}

import { ArrowLeft, ArrowRight, Columns2, Info } from 'lucide-react';

import { GrowthBadge } from './GrowthBadge';
import { PeriodStatsPanel } from './PeriodStatsPanel';

import type { Comparison } from './types';

type ComparisonSectionProps = {
  comparison: Comparison;
  comparisonCount: number;
};

export function ComparisonSection({ comparison, comparisonCount }: ComparisonSectionProps) {
  const { name, before, after, growthCount, changeSummary } = comparison;
  // Before와 After 막대를 같은 눈금으로 비교할 수 있게 최댓값을 함께 쓴다.
  const maxCount = Math.max(
    ...[...before.monthlyCounts, ...after.monthlyCounts].map(({ count }) => count),
  );

  return (
    <section aria-labelledby="comparison-title" className="mt-9">
      <div className="flex flex-wrap items-center justify-between gap-(--space-xs) pb-0.5">
        <div className="flex flex-wrap items-center gap-(--space-xs)">
          <h2
            id="comparison-title"
            className="text-(length:--fs-h3) leading-7 font-medium tracking-tight"
          >
            Before & After 비교
          </h2>
          <GrowthBadge tone="sub">
            기간: {name} ({before.startDate.slice(0, 7)} ~ {after.endDate.slice(0, 7)})
          </GrowthBadge>
        </div>
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            aria-label="이전 비교"
            className="grid size-8 cursor-pointer place-items-center rounded-(--radius-sm) border border-(--border-default)"
          >
            <ArrowLeft className="size-3.5" aria-hidden />
          </button>
          <span className="type-caption flex h-6.5 items-center rounded-(--radius-sm) border border-(--border-default) px-(--space-sm)">
            {name} (1/{comparisonCount})
          </span>
          <button
            type="button"
            aria-label="다음 비교"
            className="grid size-8 cursor-pointer place-items-center rounded-(--radius-sm) border border-(--border-default)"
          >
            <ArrowRight className="size-3.5" aria-hidden />
          </button>
          <button
            type="button"
            className="flex h-9 cursor-pointer items-center gap-1.5 rounded-(--radius-sm) bg-(--button-primary) px-3 text-(length:--fs-body-sub) font-medium text-(--text-inverse)"
          >
            <Columns2 className="size-3.5" aria-hidden />새 비교 등록
          </button>
        </div>
      </div>

      <div className="rounded-(--radius-md) border border-(--border-default) p-(--space-sm)">
        <div className="flex flex-wrap items-center justify-between gap-(--space-xs) px-(--space-xs)">
          <p className="flex items-center gap-1.5 text-(length:--fs-body-sub) leading-5.5 font-medium tracking-tight">
            <Info className="size-4 shrink-0 text-(--raw-navy-line)" aria-hidden />
            현재 설정된 기간({before.startDate.slice(0, 7)}~{after.endDate.slice(0, 7)})의 작업물
            변화와 분야별 비중을 한눈에 비교해요.
          </p>
          <GrowthBadge tone="outline">설정 기간 기준</GrowthBadge>
        </div>

        <div className="mt-(--space-sm) grid gap-(--space-md) lg:grid-cols-2 lg:gap-0 lg:divide-x lg:divide-(--text-sub)">
          <PeriodStatsPanel label="BEFORE" stats={before} maxCount={maxCount} badge="기준 시점" />
          <PeriodStatsPanel
            label="AFTER"
            stats={after}
            maxCount={maxCount}
            badge={`성장 지표 (+${growthCount}건)`}
            isHighlighted
          />
        </div>

        <p className="mt-(--space-md) rounded-(--radius-sm) bg-(--bg-sub) px-(--space-xs) py-1.5 text-(length:--fs-body-sub) leading-5.5 font-medium tracking-tight">
          변화 요약: {changeSummary}
        </p>
      </div>
    </section>
  );
}

import Link from 'next/link';
import { ArrowLeft, ArrowRight, Columns2, Info } from 'lucide-react';

import { formatDots } from './growth-dates';
import { getGrowthHref } from './growth-query';
import { formatChange } from './growth-stats';
import { GrowthBadge } from './GrowthBadge';
import { PeriodStatsPanel } from './PeriodStatsPanel';

import type { GrowthQuery } from './growth-query';
import type { Comparison } from './types';

type ComparisonSectionProps = {
  comparisons: Comparison[];
  query: GrowthQuery;
};

const ARROW_CLASS =
  'grid size-8 place-items-center rounded-(--radius-sm) border border-(--border-default)';

export function ComparisonSection({ comparisons, query }: ComparisonSectionProps) {
  const count = comparisons.length;
  const index = Math.max(
    0,
    comparisons.findIndex(({ id }) => id === query.comparisonId),
  );
  const comparison = comparisons.at(index);
  // 끝에서 다음을 누르면 처음으로 돌아간다.
  const getMovedHref = (amount: number) =>
    getGrowthHref({ ...query, comparisonId: comparisons[(index + amount + count) % count].id });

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
          {comparison && (
            <GrowthBadge tone="sub">
              기간: {comparison.name} ({getMonthRange(comparison)})
            </GrowthBadge>
          )}
        </div>
        <div className="flex items-center gap-1.5">
          {comparison && count > 1 && (
            <Link
              href={getMovedHref(-1)}
              scroll={false}
              aria-label="이전 비교"
              className={ARROW_CLASS}
            >
              <ArrowLeft className="size-3.5" aria-hidden />
            </Link>
          )}
          {comparison && (
            <span className="type-caption flex h-6.5 items-center rounded-(--radius-sm) border border-(--border-default) px-(--space-sm)">
              {comparison.name} ({index + 1}/{count})
            </span>
          )}
          {comparison && count > 1 && (
            <Link
              href={getMovedHref(1)}
              scroll={false}
              aria-label="다음 비교"
              className={ARROW_CLASS}
            >
              <ArrowRight className="size-3.5" aria-hidden />
            </Link>
          )}
          <Link
            href={getGrowthHref({ isManaging: true, comparisonId: comparison?.id })}
            className="flex h-9 items-center gap-1.5 rounded-(--radius-sm) bg-(--button-primary) px-3 text-(length:--fs-body-sub) font-medium text-(--text-inverse)"
          >
            <Columns2 className="size-3.5" aria-hidden />
            {comparison ? '비교 등록 · 관리' : '새 비교 등록'}
          </Link>
        </div>
      </div>

      <div className="rounded-(--radius-md) border border-(--border-default) p-(--space-sm)">
        {comparison ? (
          <ComparisonStats comparison={comparison} />
        ) : (
          <p className="py-(--space-xl) text-center text-(length:--fs-body-sub) leading-5.5 text-(--text-sub)">
            아직 등록한 비교가 없어요.
            <br />두 기간을 등록하면 작업물 수와 분야별 비중을 한눈에 비교할 수 있어요.
          </p>
        )}
      </div>
    </section>
  );
}

function getMonthRange({ before, after }: Comparison) {
  return `${formatDots(before.startDate.slice(0, 7))} ~ ${formatDots(after.endDate.slice(0, 7))}`;
}

function ComparisonStats({ comparison }: { comparison: Comparison }) {
  const { before, after, changeSummary } = comparison;
  // Before와 After 막대를 같은 눈금으로 비교할 수 있게 최댓값을 함께 쓴다.
  const maxCount = Math.max(
    1,
    ...[...before.monthlyCounts, ...after.monthlyCounts].map(({ count }) => count),
  );

  return (
    <>
      <div className="flex flex-wrap items-center justify-between gap-(--space-xs) px-(--space-xs)">
        <p className="flex items-center gap-1.5 text-(length:--fs-body-sub) leading-5.5 font-medium tracking-tight">
          <Info className="size-4 shrink-0 text-(--raw-navy-line)" aria-hidden />
          현재 설정된 기간({getMonthRange(comparison)})의 작업물 변화와 분야별 비중을 한눈에
          비교해요.
        </p>
        <GrowthBadge tone="outline">설정 기간 기준</GrowthBadge>
      </div>

      <div className="mt-(--space-sm) grid gap-(--space-md) lg:grid-cols-2 lg:gap-0 lg:divide-x lg:divide-(--text-sub)">
        <PeriodStatsPanel label="BEFORE" stats={before} maxCount={maxCount} badge="기준 시점" />
        <PeriodStatsPanel
          label="AFTER"
          stats={after}
          maxCount={maxCount}
          badge={`성장 지표 (${formatChange(after.totalCount - before.totalCount)}건)`}
          isHighlighted
        />
      </div>

      <p className="mt-(--space-md) rounded-(--radius-sm) bg-(--bg-sub) px-(--space-xs) py-1.5 text-(length:--fs-body-sub) leading-5.5 font-medium tracking-tight wrap-break-word whitespace-pre-line">
        변화 요약: {changeSummary || '아직 입력한 내용이 없어요.'}
      </p>
    </>
  );
}

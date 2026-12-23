'use client';

import { useState } from 'react';
import { ArrowLeft, ArrowRight, Info } from 'lucide-react';

import { GrowthSnapshot } from './GrowthSnapshot';

import type { GrowthComparison } from './types';

type BeforeAfterSectionProps = {
  comparisons: GrowthComparison[];
};

const ARROW_CLASS =
  'flex size-8 cursor-pointer items-center justify-center rounded-(--radius-sm) border border-(--border-default) disabled:cursor-default disabled:opacity-40';

export function BeforeAfterSection({ comparisons }: BeforeAfterSectionProps) {
  const [index, setIndex] = useState(0);
  const comparison = comparisons.at(index);

  if (!comparison) {
    return (
      <section className="flex flex-col gap-(--space-xs) text-(length:--fs-body-sub) leading-5.5">
        <h2 className="text-(length:--fs-h3) leading-7 font-medium">Before & After 비교</h2>
        <p className="rounded-(--radius-md) border border-(--border-default) p-(--space-md) text-center text-(--text-sub)">
          등록한 비교가 없어요.
        </p>
      </section>
    );
  }

  const { name, period, before, after, summary } = comparison;
  const maxCount = Math.max(
    ...[...before.monthlyCounts, ...after.monthlyCounts].map(({ count }) => count),
  );

  return (
    <section className="flex flex-col gap-(--space-xs) text-(length:--fs-body-sub) leading-5.5">
      <header className="flex flex-wrap items-center justify-between gap-(--space-xs)">
        <div className="flex flex-wrap items-center gap-(--space-xs)">
          <h2 className="text-(length:--fs-h3) leading-7 font-medium">Before & After 비교</h2>
          <p className="rounded-sm border border-(--border-default) bg-(--bg-sub) px-(--space-xs) py-0.5 text-(--text-sub)">
            기간: {name} ({period})
          </p>
        </div>
        <div className="flex items-center gap-(--space-xs)">
          <button
            type="button"
            aria-label="이전 비교"
            disabled={index === 0}
            onClick={() => setIndex((prev) => prev - 1)}
            className={ARROW_CLASS}
          >
            <ArrowLeft className="size-3.5" />
          </button>
          <button
            type="button"
            aria-label="다음 비교"
            disabled={index === comparisons.length - 1}
            onClick={() => setIndex((prev) => prev + 1)}
            className={ARROW_CLASS}
          >
            <ArrowRight className="size-3.5" />
          </button>
          <p className="flex h-9 items-center rounded-lg border border-(--border-default) px-6.5 text-(length:--fs-caption) font-medium whitespace-nowrap max-sm:px-3">
            {name} ({index + 1}/{comparisons.length})
          </p>
        </div>
      </header>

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
    </section>
  );
}

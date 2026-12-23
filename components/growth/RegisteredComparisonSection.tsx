import Link from 'next/link';
import { Columns2 } from 'lucide-react';

import { MAX_COMPARISON_COUNT } from './comparison-rules';
import { ComparisonDetailCard } from './ComparisonDetailCard';
import { formatDots } from './growth-dates';
import { getGrowthHref } from './growth-query';
import { GrowthBadge } from './GrowthBadge';

import type { Comparison } from './types';

type RegisteredComparisonSectionProps = {
  comparisons: Comparison[];
  selected: Comparison | undefined;
};

export function RegisteredComparisonSection({
  comparisons,
  selected,
}: RegisteredComparisonSectionProps) {
  return (
    <section
      id="registered-comparison"
      aria-labelledby="registered-comparison-title"
      className="mt-(--space-lg) rounded-(--radius-md) border border-(--text-muted) p-(--space-sm)"
    >
      <div className="flex flex-wrap items-center justify-between gap-(--space-xs)">
        <h2
          id="registered-comparison-title"
          className="flex items-center gap-1 text-(length:--fs-body-sub) leading-5.5 font-medium tracking-tight"
        >
          <Columns2 className="size-4" aria-hidden />
          등록된 Before & After 비교
        </h2>
        {selected && (
          <GrowthBadge tone="outline">
            {selected.name} 선택 중 (최대 {MAX_COMPARISON_COUNT}개)
          </GrowthBadge>
        )}
      </div>

      {selected ? (
        <div className="mt-(--space-xs) grid gap-(--space-sm) lg:grid-cols-12">
          <ul className="grid gap-1 sm:grid-cols-3 lg:col-span-5">
            {comparisons.map(({ id, name, before, after, changeSummary }) => (
              <li key={id}>
                <Link
                  href={getGrowthHref({ isManaging: true, comparisonId: id })}
                  scroll={false}
                  aria-current={id === selected.id ? 'true' : undefined}
                  className="group flex h-36 w-full flex-col justify-between rounded-(--radius-sm) border border-(--border-default) bg-(--bg-sub) p-(--space-xs) text-left aria-[current=true]:border-2 aria-[current=true]:border-(--button-primary) aria-[current=true]:bg-(--border-default)"
                >
                  <span className="type-caption flex w-full justify-between">
                    {name}
                    <span className="text-(--text-sub) group-aria-[current=true]:hidden">
                      선택 가능
                    </span>
                  </span>
                  <span className="line-clamp-2 text-(length:--fs-body-sub) leading-5.5 font-medium tracking-tight wrap-anywhere">
                    {changeSummary || '변화 요약 없음'}
                  </span>
                  <span className="type-caption text-(--text-sub)">
                    {formatDots(before.startDate)} ~<br />
                    {formatDots(after.endDate)}
                  </span>
                </Link>
              </li>
            ))}
          </ul>
          <div className="lg:col-span-7">
            <ComparisonDetailCard comparison={selected} />
          </div>
        </div>
      ) : (
        <p className="py-(--space-lg) text-center text-(length:--fs-body-sub) text-(--text-sub)">
          아직 등록한 비교가 없어요. 아래에서 첫 비교를 등록해 보세요.
        </p>
      )}
    </section>
  );
}

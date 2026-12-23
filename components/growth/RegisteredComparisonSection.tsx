import { Columns2 } from 'lucide-react';

import { ComparisonDetailCard } from './ComparisonDetailCard';
import { GrowthBadge } from './GrowthBadge';

import type { ComparisonDetail, RegisteredComparison } from './types';

type RegisteredComparisonSectionProps = {
  comparisons: RegisteredComparison[];
  selectedDetail: ComparisonDetail;
  maxCount: number;
};

export function RegisteredComparisonSection({
  comparisons,
  selectedDetail,
  maxCount,
}: RegisteredComparisonSectionProps) {
  return (
    <section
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
        <GrowthBadge tone="outline">
          {selectedDetail.name} 선택 중 (최대 {maxCount}개)
        </GrowthBadge>
      </div>

      <div className="mt-(--space-xs) grid gap-(--space-sm) lg:grid-cols-12">
        <ul className="grid gap-1 sm:grid-cols-3 lg:col-span-5">
          {comparisons.map(({ id, name, title, period }) => (
            <li key={id}>
              <button
                type="button"
                aria-pressed={name === selectedDetail.name}
                className="group flex h-36 w-full cursor-pointer flex-col justify-between rounded-(--radius-sm) border border-(--border-default) bg-(--bg-sub) p-(--space-xs) text-left aria-pressed:border-2 aria-pressed:border-(--button-primary) aria-pressed:bg-(--border-default)"
              >
                <span className="type-caption flex w-full justify-between">
                  {name}
                  <span className="text-(--text-sub) group-aria-pressed:hidden">선택 가능</span>
                </span>
                <span className="text-(length:--fs-body-sub) leading-5.5 font-medium tracking-tight">
                  {title}
                </span>
                <span className="type-caption text-(--text-sub)">
                  {period.startDate} ~<br />
                  {period.endDate}
                </span>
              </button>
            </li>
          ))}
        </ul>
        <div className="lg:col-span-7">
          <ComparisonDetailCard detail={selectedDetail} />
        </div>
      </div>
    </section>
  );
}

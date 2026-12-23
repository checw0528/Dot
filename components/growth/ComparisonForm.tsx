import { CircleAlert, Info } from 'lucide-react';

import { MAX_COMPARISON_COUNT } from './comparison-rules';
import { GrowthBadge } from './GrowthBadge';
import { PeriodDateField } from './PeriodDateField';

import type { DateRange } from './types';

type ComparisonFormProps = {
  title: string;
  isBlocked: boolean;
  countLabel: string;
  before: DateRange | null;
  after: DateRange | null;
  today: string;
  onBeforeChange: (period: DateRange) => void;
  onAfterChange: (period: DateRange) => void;
};

export function ComparisonForm({
  title,
  isBlocked,
  countLabel,
  before,
  after,
  today,
  onBeforeChange,
  onAfterChange,
}: ComparisonFormProps) {
  const groups = [
    { label: 'Before 기간', period: before, align: 'left', onApply: onBeforeChange },
    { label: 'After 기간', period: after, align: 'right', onApply: onAfterChange },
  ] as const;

  return (
    <section
      aria-labelledby="comparison-form-title"
      className="relative rounded-(--radius-md) border border-(--text-muted) p-(--space-sm)"
    >
      <div className="flex items-center justify-between gap-(--space-xs)">
        <h2
          id="comparison-form-title"
          className="flex items-center gap-1 text-(length:--fs-body-sub) leading-5.5 font-medium tracking-tight"
        >
          <Info className="size-4" aria-hidden />
          {title}
        </h2>
        <GrowthBadge tone="error">{countLabel}</GrowthBadge>
      </div>

      {isBlocked && (
        <div className="mt-(--space-xs) flex gap-(--space-xs) rounded-(--radius-md) border border-(--point-error) bg-(--point-error-bg) px-(--space-xs) py-2 text-(length:--fs-body-sub) leading-5.5 font-medium tracking-tight text-(--point-error)">
          <CircleAlert className="mt-0.5 size-4 shrink-0" aria-hidden />
          <p>
            사용자당 최대 {MAX_COMPARISON_COUNT}개까지만 등록할 수 있어요
            <br />새 비교를 등록하려면 기존에 등록된 Before & After 비교 중 1개를 먼저 삭제해
            주세요.
          </p>
        </div>
      )}

      <div className="type-caption mt-(--space-xs) rounded-(--radius-md) border border-(--border-default) bg-(--bg-sub) p-(--space-xs)">
        <div className="flex flex-wrap justify-between gap-x-(--space-xs)">
          <h3>비교 기간 설정 (년·월·일)</h3>
          <p className="text-(--text-sub)">각 기간은 최대 1년(12개월)까지 설정할 수 있어요.</p>
        </div>
        <div className="mt-1 grid gap-(--space-xs) sm:grid-cols-2">
          {groups.map(({ label: groupLabel, period, align, onApply }) => (
            <fieldset
              key={groupLabel}
              disabled={isBlocked}
              className="rounded-(--radius-sm) border border-(--text-muted) bg-(--bg-default) p-1 disabled:opacity-50"
            >
              <legend className="float-left w-full">{groupLabel}</legend>
              <div className="clear-both grid grid-cols-2 gap-1">
                <PeriodDateField
                  groupLabel={groupLabel}
                  label="시작일"
                  date={period?.startDate}
                  align={align}
                  period={period}
                  today={today}
                  onApply={onApply}
                />
                <PeriodDateField
                  groupLabel={groupLabel}
                  label="종료일"
                  date={period?.endDate}
                  align={align}
                  period={period}
                  today={today}
                  onApply={onApply}
                />
              </div>
            </fieldset>
          ))}
        </div>
        <p className="mt-1 rounded-(--radius-sm) border border-(--text-muted) bg-(--bg-default) px-(--space-xs) py-1">
          입력한 기간에 게시한 글을 바탕으로 비교 그래프가 만들어져요.
        </p>
      </div>
    </section>
  );
}

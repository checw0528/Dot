import { CircleAlert, Info } from 'lucide-react';

import { GrowthBadge } from './GrowthBadge';
import { PeriodDateField } from './PeriodDateField';

import type { DateRange } from './types';

const PERIOD_GROUPS = ['Before 기간', 'After 기간'] as const;
const DATE_LABELS = ['시작일', '종료일'] as const;

type ComparisonFormProps = {
  isFull: boolean;
  maxCount: number;
  countLabel: string;
  calendarMonth: string;
  selectedPeriod: DateRange;
};

export function ComparisonForm({
  isFull,
  maxCount,
  countLabel,
  calendarMonth,
  selectedPeriod,
}: ComparisonFormProps) {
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
          Before & After 비교 등록 안내
        </h2>
        <GrowthBadge tone="error">{countLabel}</GrowthBadge>
      </div>

      {isFull && (
        <div className="mt-(--space-xs) flex gap-(--space-xs) rounded-(--radius-md) border border-(--point-error) bg-(--point-error-bg) px-(--space-xs) py-2 text-(length:--fs-body-sub) leading-5.5 font-medium tracking-tight text-(--point-error)">
          <CircleAlert className="mt-0.5 size-4 shrink-0" aria-hidden />
          <p>
            사용자당 최대 {maxCount}개까지만 등록할 수 있어요
            <br />새 비교를 등록하려면 기존에 등록된 Before & After 비교 중 1개를 먼저 삭제해
            주세요.
          </p>
        </div>
      )}

      <div className="type-caption mt-(--space-xs) rounded-(--radius-md) border border-(--border-default) bg-(--bg-sub) p-(--space-xs)">
        <div className="flex flex-wrap justify-between gap-x-(--space-xs)">
          <h3>비교 기간 설정 (년·월·일)</h3>
          <p className="text-(--text-sub)">
            오늘 날짜 및 기간 리셋: 현재 1년(365일, 12개월) 단위로 지원해요.
          </p>
        </div>
        <div className="mt-1 grid gap-(--space-xs) sm:grid-cols-2">
          {PERIOD_GROUPS.map((group) => (
            <fieldset
              key={group}
              className="rounded-(--radius-sm) border border-(--text-muted) bg-(--bg-default) p-1"
            >
              <legend className="float-left w-full">{group}</legend>
              <div className="clear-both grid grid-cols-2 gap-1">
                {DATE_LABELS.map((label) => (
                  <PeriodDateField
                    key={label}
                    groupLabel={group}
                    label={label}
                    align={group === 'Before 기간' ? 'left' : 'right'}
                    calendarMonth={calendarMonth}
                    selectedPeriod={selectedPeriod}
                  />
                ))}
              </div>
            </fieldset>
          ))}
        </div>
        <p className="mt-1 rounded-(--radius-sm) border border-(--text-muted) bg-(--bg-default) px-(--space-xs) py-1">
          입력한 기간에 대한 충분한 데이터를 바탕으로 비교 그래프가 생성 · 출력돼요.
        </p>
      </div>
    </section>
  );
}

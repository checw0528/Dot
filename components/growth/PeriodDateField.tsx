import { PeriodPicker } from './PeriodPicker';

import type { DateRange } from './types';

type PeriodDateFieldProps = {
  groupLabel: string;
  label: string;
  align: 'left' | 'right';
  calendarMonth: string;
  selectedPeriod: DateRange;
};

export function PeriodDateField({
  groupLabel,
  label,
  align,
  calendarMonth,
  selectedPeriod,
}: PeriodDateFieldProps) {
  return (
    <div>
      <span className="text-(--text-sub)">{label}</span>
      <PeriodPicker
        triggerLabel={`${groupLabel} ${label} 선택`}
        triggerClassName="mt-0.5 block h-6.5 w-full cursor-pointer truncate rounded-(--radius-sm) border border-(--text-muted) bg-(--bg-sub) px-(--space-xs) text-left aria-expanded:border-(--button-primary)"
        align={align}
        calendarMonth={calendarMonth}
        selectedPeriod={selectedPeriod}
      >
        연도.월.일 선택
      </PeriodPicker>
    </div>
  );
}

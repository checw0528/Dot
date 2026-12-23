import { formatDots } from './growth-dates';
import { PeriodPicker } from './PeriodPicker';

import type { DateRange } from './types';

type PeriodDateFieldProps = {
  groupLabel: string;
  label: string;
  date: string | undefined;
  align: 'left' | 'right';
  period: DateRange | null;
  today: string;
  onApply: (period: DateRange) => void;
};

// 시작일과 종료일 중 무엇을 눌러도 두 날짜를 함께 고르는 달력이 열린다.
export function PeriodDateField({
  groupLabel,
  label,
  date,
  align,
  period,
  today,
  onApply,
}: PeriodDateFieldProps) {
  return (
    <div>
      <span className="text-(--text-sub)">{label}</span>
      <PeriodPicker
        title={groupLabel}
        triggerLabel={`${groupLabel} ${label} ${date ? formatDots(date) : '선택'}`}
        triggerClassName="mt-0.5 block h-6.5 w-full cursor-pointer truncate rounded-(--radius-sm) border border-(--text-muted) bg-(--bg-sub) px-(--space-xs) text-left aria-expanded:border-(--button-primary)"
        align={align}
        period={period}
        today={today}
        onApply={onApply}
      >
        {date ? formatDots(date) : '연도.월.일 선택'}
      </PeriodPicker>
    </div>
  );
}

import { useState } from 'react';
import { X } from 'lucide-react';

import { getMovedMonth, isValidDate } from './growth-dates';
import { PeriodCalendar } from './PeriodCalendar';

import type { DateRange } from './types';

type PeriodDialogProps = {
  title?: string;
  period: DateRange | null;
  today: string;
  onApply: (period: DateRange) => void;
  onClose: () => void;
};

export function PeriodDialog({ title, period, today, onApply, onClose }: PeriodDialogProps) {
  const [startDate, setStartDate] = useState(period?.startDate ?? '');
  const [endDate, setEndDate] = useState(period?.endDate ?? '');
  const [month, setMonth] = useState((period?.endDate ?? today).slice(0, 7));

  const canApply =
    isValidDate(startDate) && isValidDate(endDate) && startDate <= endDate && endDate <= today;
  const fields = [
    { label: '시작일', date: startDate, onChange: setStartDate },
    { label: '종료일', date: endDate, onChange: setEndDate },
  ];

  // 첫 번째로 누른 날이 시작일, 두 번째가 종료일이다. 둘 다 있으면 처음부터 다시 고른다.
  const handleSelect = (date: string) => {
    if (!startDate || endDate || date < startDate) {
      setStartDate(date);
      setEndDate('');
    } else {
      setEndDate(date);
    }
  };

  return (
    <div
      role="dialog"
      aria-label={title ?? '기간 선택'}
      className="rounded-(--radius-md) border border-(--border-default) bg-(--bg-default) p-(--space-md) text-(--text-default) shadow-xl"
    >
      <div className="flex h-8 items-center justify-between">
        <h2 className="text-(length:--fs-h3) leading-7 font-medium tracking-tight">{title}</h2>
        <button
          type="button"
          onClick={onClose}
          aria-label="닫기"
          className="grid size-8 cursor-pointer place-items-center rounded-full bg-(--bg-sub)"
        >
          <X className="size-3.5" aria-hidden />
        </button>
      </div>

      {fields.map(({ label, date, onChange }) => (
        <label key={label} className="type-caption mt-(--space-xs) block">
          {label}
          <input
            type="date"
            value={date}
            max={today}
            onChange={(event) => {
              const { value } = event.target;
              onChange(value);
              if (isValidDate(value) && value <= today) setMonth(value.slice(0, 7));
            }}
            className="mt-1 block h-9.5 w-full rounded-(--radius-sm) border border-(--text-sub) bg-(--bg-default) px-(--space-xs) text-(length:--fs-body-sub)"
          />
        </label>
      ))}

      <PeriodCalendar
        month={month}
        startDate={startDate}
        endDate={endDate}
        today={today}
        onMonthMove={(amount) => setMonth((prev) => getMovedMonth(prev, amount))}
        onSelect={handleSelect}
      />

      <button
        type="button"
        disabled={!canApply}
        onClick={() => onApply({ startDate, endDate })}
        className="mx-auto mt-(--space-xs) block h-9.5 cursor-pointer rounded-full bg-(--button-primary) px-(--space-sm) text-(length:--fs-body-sub) font-medium text-(--text-inverse) disabled:cursor-not-allowed disabled:opacity-40"
      >
        적용하기
      </button>
    </div>
  );
}

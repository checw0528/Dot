import { X } from 'lucide-react';

import { PeriodCalendar } from './PeriodCalendar';

import type { DateRange } from './types';

type PeriodDialogProps = {
  title?: string;
  calendarMonth: string;
  selectedPeriod: DateRange;
  onClose: () => void;
};

export function PeriodDialog({ title, calendarMonth, selectedPeriod, onClose }: PeriodDialogProps) {
  const fields = [
    { label: '시작일', date: selectedPeriod.startDate },
    { label: '종료일', date: selectedPeriod.endDate },
  ];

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

      {fields.map(({ label, date }) => (
        <label key={label} className="type-caption mt-(--space-xs) block">
          {label}
          <input
            type="text"
            readOnly
            value={date}
            className="mt-1 block h-9.5 w-full rounded-(--radius-sm) border border-(--text-sub) bg-(--bg-default) px-(--space-xs) text-(length:--fs-body-sub)"
          />
        </label>
      ))}

      <PeriodCalendar month={calendarMonth} selectedPeriod={selectedPeriod} />

      <button
        type="button"
        className="mx-auto mt-(--space-xs) block h-9.5 cursor-pointer rounded-full bg-(--button-primary) px-(--space-sm) text-(length:--fs-body-sub) font-medium text-(--text-inverse)"
      >
        적용하기
      </button>
    </div>
  );
}

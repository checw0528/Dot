'use client';

import { useState } from 'react';
import { clsx } from 'clsx';
import { ChevronLeft, ChevronRight } from 'lucide-react';

import { getCalendarDays, getMovedMonth, toYearMonth, WEEKDAYS } from './calendar';

type DatePickerProps = {
  selectedDate: string;
  today: string;
  onSelect: (date: string) => void;
};

const ARROW_CLASS =
  'flex size-7 cursor-pointer items-center justify-center rounded-(--radius-sm) border border-(--border-default) text-(--text-sub)';

export function DatePicker({ selectedDate, today, onSelect }: DatePickerProps) {
  const [yearMonth, setYearMonth] = useState(() => toYearMonth(selectedDate || today));

  return (
    <div
      role="group"
      aria-label="날짜 선택"
      className="absolute top-full right-0 z-10 flex w-80 max-w-full flex-col gap-(--space-sm) rounded-(--radius-md) border border-(--border-default) bg-(--bg-default) p-(--space-sm) sm:right-12"
    >
      <div className="flex items-center justify-between">
        <button
          type="button"
          aria-label="이전 달"
          onClick={() => setYearMonth((prev) => getMovedMonth(prev, -1))}
          className={ARROW_CLASS}
        >
          <ChevronLeft className="size-4.5" />
        </button>
        <p className="text-(length:--fs-body-sub) leading-5.5">
          {yearMonth.year}. {yearMonth.month}
        </p>
        <button
          type="button"
          aria-label="다음 달"
          onClick={() => setYearMonth((prev) => getMovedMonth(prev, 1))}
          className={ARROW_CLASS}
        >
          <ChevronRight className="size-4.5" />
        </button>
      </div>

      <div className="grid grid-cols-7 justify-items-center gap-y-1 border-b border-(--border-default) pb-(--space-sm) text-(length:--fs-caption) leading-4 font-medium">
        {WEEKDAYS.map((weekday) => (
          <span key={weekday} className="py-1 pb-(--space-sm) text-(--text-sub)">
            {weekday}
          </span>
        ))}
        {getCalendarDays(yearMonth).map((day) => (
          <button
            key={day.date}
            type="button"
            aria-label={day.date}
            aria-pressed={day.date === selectedDate}
            onClick={() => onSelect(day.date)}
            className={clsx(
              'size-8 cursor-pointer rounded-(--radius-sm) aria-pressed:bg-(--bg-strong) aria-pressed:text-(--text-inverse)',
              !day.isCurrentMonth && 'text-(--point-purple)',
            )}
          >
            {day.day}
          </button>
        ))}
      </div>
    </div>
  );
}

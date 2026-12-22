'use client';

import { useState } from 'react';
import { clsx } from 'clsx';
import { CalendarDays } from 'lucide-react';

import { DatePicker } from './DatePicker';

type DateFieldProps = {
  defaultDate: string;
  today: string;
};

export function DateField({ defaultDate, today }: DateFieldProps) {
  const [date, setDate] = useState(defaultDate);
  const [isOpen, setIsOpen] = useState(false);

  const handleSelect = (nextDate: string) => {
    setDate(nextDate);
    setIsOpen(false);
  };

  return (
    <div className="flex flex-col gap-1.5">
      <p className="leading-4.5 font-bold">
        날짜 <span className="text-(--point-error)">*</span>
      </p>
      <div className="relative">
        <input type="hidden" name="date" value={date} />
        <button
          type="button"
          aria-label={date ? `날짜 ${date}` : '날짜 선택'}
          aria-expanded={isOpen}
          onClick={() => setIsOpen((prev) => !prev)}
          className={clsx(
            'flex h-11.5 w-full cursor-pointer items-center justify-between rounded-(--radius-sm) bg-(--bg-default) font-medium',
            isOpen
              ? 'border-3 border-(--point-purple) px-3.5'
              : 'border border-(--border-default) px-(--space-sm)',
            !date && !isOpen && 'text-(--text-muted)',
          )}
        >
          {date ? date.replaceAll('-', '.') : 'YYYY.MM.DD'}
          <CalendarDays className="size-5 text-(--text-default)" />
        </button>
        {isOpen && <DatePicker selectedDate={date} today={today} onSelect={handleSelect} />}
      </div>
    </div>
  );
}

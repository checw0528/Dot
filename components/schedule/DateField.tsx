'use client';

import { useState } from 'react';
import { clsx } from 'clsx';
import { CalendarDays } from 'lucide-react';

import { FieldError } from '@/components/auth/FieldError';

import { DatePicker } from './DatePicker';

type DateFieldProps = {
  defaultDate: string;
  today: string;
  errorMessage?: string;
  onChange: () => void;
};

export function DateField({ defaultDate, today, errorMessage, onChange }: DateFieldProps) {
  const [date, setDate] = useState(defaultDate);
  const [isOpen, setIsOpen] = useState(false);

  const handleSelect = (nextDate: string) => {
    setDate(nextDate);
    setIsOpen(false);
    onChange();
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
          aria-describedby={errorMessage ? 'date-error' : undefined}
          onClick={() => setIsOpen((prev) => !prev)}
          className={clsx(
            'flex h-11.5 w-full cursor-pointer items-center justify-between rounded-(--radius-sm) bg-(--bg-default) font-medium',
            isOpen
              ? 'border-3 border-(--point-purple) px-3.5'
              : 'border border-(--border-default) px-(--space-sm)',
            errorMessage && 'bg-(--point-error-bg)!',
            !date && !isOpen && 'text-(--text-muted)',
          )}
        >
          {date ? date.replaceAll('-', '.') : 'YYYY.MM.DD'}
          <CalendarDays className="size-5 text-(--text-default)" />
        </button>
        {isOpen && <DatePicker selectedDate={date} today={today} onSelect={handleSelect} />}
      </div>
      <FieldError id="date-error" message={errorMessage} />
    </div>
  );
}

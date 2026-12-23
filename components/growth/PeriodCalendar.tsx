import { ArrowLeft, ArrowRight } from 'lucide-react';

import { getCalendarWeeks } from './calendar-days';

import type { DateRange } from './types';

const WEEKDAYS = ['일', '월', '화', '수', '목', '금', '토'] as const;

type PeriodCalendarProps = {
  month: string;
  selectedPeriod: DateRange;
};

export function PeriodCalendar({ month, selectedPeriod }: PeriodCalendarProps) {
  const [year, monthNumber] = month.split('.').map(Number);
  const weeks = getCalendarWeeks(month, selectedPeriod);

  return (
    <div className="mt-(--space-sm)">
      <div className="flex items-center justify-between">
        <button
          type="button"
          aria-label="이전 달"
          className="grid size-6 cursor-pointer place-items-center"
        >
          <ArrowLeft className="size-3.5" aria-hidden />
        </button>
        <p className="text-(length:--fs-h3) leading-7 font-medium tracking-tight">
          {year}년 {monthNumber}월
        </p>
        <button
          type="button"
          aria-label="다음 달"
          className="grid size-6 cursor-pointer place-items-center"
        >
          <ArrowRight className="size-3.5" aria-hidden />
        </button>
      </div>

      <table className="type-caption mt-(--space-xs) w-full table-fixed text-center">
        <thead className="text-(--text-sub)">
          <tr>
            {WEEKDAYS.map((weekday) => (
              <th key={weekday} scope="col" className="h-7 font-medium">
                {weekday}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {weeks.map((days) => (
            <tr key={days[0].date}>
              {days.map((day, dayIndex) => (
                <td
                  key={day.date}
                  data-in-range={day.isInRange || undefined}
                  data-start={day.date === selectedPeriod.startDate || dayIndex === 0 || undefined}
                  data-end={day.date === selectedPeriod.endDate || dayIndex === 6 || undefined}
                  className="group h-9 py-0.5"
                >
                  <button
                    type="button"
                    data-outside={!day.isCurrentMonth || undefined}
                    aria-pressed={day.isRangeEdge}
                    className="size-full cursor-pointer group-data-end:rounded-r-full group-data-in-range:bg-(--bg-sub) group-data-start:rounded-l-full aria-pressed:rounded-full aria-pressed:bg-(--bg-charcoal) aria-pressed:text-(--text-inverse) data-outside:text-(--text-muted)"
                  >
                    {day.dayOfMonth}
                  </button>
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

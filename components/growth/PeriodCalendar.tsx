import { ArrowLeft, ArrowRight } from 'lucide-react';

import { getCalendarWeeks } from './calendar-days';

const WEEKDAYS = ['일', '월', '화', '수', '목', '금', '토'] as const;

type PeriodCalendarProps = {
  month: string;
  startDate: string;
  endDate: string;
  today: string;
  onMonthMove: (amount: number) => void;
  onSelect: (date: string) => void;
};

export function PeriodCalendar({
  month,
  startDate,
  endDate,
  today,
  onMonthMove,
  onSelect,
}: PeriodCalendarProps) {
  const [year, monthNumber] = month.split('-').map(Number);
  // 종료일을 아직 고르지 않았으면 시작일 하루만 표시한다.
  const lastDate = endDate || startDate;

  return (
    <div className="mt-(--space-sm)">
      <div className="flex items-center justify-between">
        <button
          type="button"
          onClick={() => onMonthMove(-1)}
          aria-label="이전 달"
          className="grid size-6 cursor-pointer place-items-center"
        >
          <ArrowLeft className="size-3.5" aria-hidden />
        </button>
        <p
          aria-live="polite"
          className="text-(length:--fs-h3) leading-7 font-medium tracking-tight"
        >
          {year}년 {monthNumber}월
        </p>
        <button
          type="button"
          onClick={() => onMonthMove(1)}
          disabled={month >= today.slice(0, 7)}
          aria-label="다음 달"
          className="grid size-6 cursor-pointer place-items-center disabled:cursor-default disabled:opacity-30"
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
          {getCalendarWeeks(month).map((days) => (
            <tr key={days[0].date}>
              {days.map(({ date, dayOfMonth, isCurrentMonth }, dayIndex) => (
                <td
                  key={date}
                  data-in-range={(date >= startDate && date <= lastDate) || undefined}
                  data-start={date === startDate || dayIndex === 0 || undefined}
                  data-end={date === lastDate || dayIndex === 6 || undefined}
                  className="group h-9 py-0.5"
                >
                  <button
                    type="button"
                    onClick={() => onSelect(date)}
                    disabled={date > today}
                    data-outside={!isCurrentMonth || undefined}
                    aria-label={date}
                    aria-pressed={date === startDate || date === lastDate}
                    className="size-full cursor-pointer group-data-end:rounded-r-full group-data-in-range:bg-(--bg-sub) group-data-start:rounded-l-full disabled:cursor-not-allowed disabled:opacity-40 aria-pressed:rounded-full aria-pressed:bg-(--bg-charcoal) aria-pressed:text-(--text-inverse) data-outside:text-(--text-muted)"
                  >
                    {dayOfMonth}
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

import { clsx } from 'clsx';

import { getDaysLeft } from './calendar';
import { DdayBadge } from './DdayBadge';

import type { CalendarDay } from './calendar';
import type { Schedule } from './types';

type CalendarCellProps = {
  day: CalendarDay;
  today: string;
  schedules: Schedule[];
  onSelect: (schedule: Schedule) => void;
};

export function CalendarCell({ day, today, schedules, onSelect }: CalendarCellProps) {
  const isToday = day.date === today;

  return (
    <div
      className={clsx(
        'flex h-19 flex-col justify-between border-t border-l border-(--border-default) p-1 text-(length:--fs-body-sub) leading-5.5 sm:p-(--space-xs)',
        !day.isCurrentMonth || schedules.length > 0 ? 'bg-(--bg-sub)' : 'bg-(--bg-default)',
      )}
    >
      <span
        aria-current={isToday ? 'date' : undefined}
        className={clsx(
          isToday &&
            'flex size-6 items-center justify-center rounded-(--radius-pill) bg-(--text-default) text-(--text-inverse)',
          !isToday && !day.isCurrentMonth && 'text-(--text-sub)',
          !isToday && day.isCurrentMonth && day.isWeekend && 'text-(--point-purple-dark)',
        )}
      >
        {day.isCurrentMonth ? day.day : `${day.month}/${day.day}`}
      </span>
      {schedules.slice(0, 1).map((schedule) => (
        <button
          key={schedule.id}
          type="button"
          aria-label={`${schedule.title} 일정 수정`}
          onClick={() => onSelect(schedule)}
          className="flex cursor-pointer self-end max-sm:-mx-1"
        >
          <DdayBadge daysLeft={getDaysLeft(schedule.date, today)} />
        </button>
      ))}
    </div>
  );
}

import { clsx } from 'clsx';

import { getDaysLeft } from './calendar';
import { DdayBadge } from './DdayBadge';

import type { CalendarDay } from './calendar';
import type { Schedule } from './types';

type CalendarCellProps = {
  day: CalendarDay;
  today: string;
  schedules: Schedule[];
  onSelect: (schedules: Schedule[]) => void;
};

export function CalendarCell({ day, today, schedules, onSelect }: CalendarCellProps) {
  const isToday = day.date === today;
  const schedule = schedules.find(({ isCompleted }) => !isCompleted) ?? schedules[0];
  const moreCount = schedules.length - 1;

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
      {schedule && (
        <button
          type="button"
          aria-label={
            moreCount > 0
              ? `${day.month}월 ${day.day}일 일정 ${schedules.length}개 보기`
              : `${schedule.title} 일정 수정`
          }
          onClick={() => onSelect(schedules)}
          className="flex cursor-pointer items-center gap-0.5 self-end max-sm:-mx-1"
        >
          {moreCount > 0 && (
            <span className="text-(length:--fs-caption) leading-4 font-medium text-(--text-sub)">
              +{moreCount}
            </span>
          )}
          <DdayBadge
            daysLeft={getDaysLeft(schedule.date, today)}
            isCompleted={schedule.isCompleted}
          />
        </button>
      )}
    </div>
  );
}

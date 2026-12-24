import { clsx } from 'clsx';

import { getDaysLeft, getDdayLabel } from './calendar';

import type { CalendarDay } from './calendar';
import type { Schedule } from './types';

type BoardCellProps = {
  day: CalendarDay;
  today: string;
  schedules: Schedule[];
  onSelect: (schedule: Schedule) => void;
  onMoreSelect: (schedules: Schedule[]) => void;
};

const VISIBLE_COUNT = 3;

// 일정 화면의 큰 달력 한 칸. 넓은 화면에서만 쓰고, 일정 제목을 칸 안에 바로 보여준다
export function BoardCell({ day, today, schedules, onSelect, onMoreSelect }: BoardCellProps) {
  const isToday = day.date === today;
  // 넘치면 마지막 줄을 '더 보기'로 쓴다
  const visibleCount = schedules.length > VISIBLE_COUNT ? VISIBLE_COUNT - 1 : VISIBLE_COUNT;
  const hiddenCount = schedules.length - visibleCount;

  return (
    <div
      className={clsx(
        'flex h-32 min-w-0 flex-col gap-1 p-1.5',
        !day.isCurrentMonth && 'bg-(--bg-sub)',
      )}
    >
      <span
        aria-current={isToday ? 'date' : undefined}
        className={clsx(
          'flex size-6 shrink-0 items-center justify-center text-(length:--fs-body-sub) leading-5.5 whitespace-nowrap',
          isToday && 'rounded-(--radius-pill) bg-(--text-default) text-(--text-inverse)',
          !isToday && !day.isCurrentMonth && 'text-(--text-muted)',
          !isToday && day.isCurrentMonth && day.isWeekend && 'text-(--point-purple-dark)',
        )}
      >
        {day.day}
      </span>
      {schedules.slice(0, visibleCount).map((schedule) => (
        <button
          key={schedule.id}
          type="button"
          aria-label={`${schedule.title} 일정 수정${schedule.isCompleted ? ' (완료)' : ''}`}
          title={schedule.title}
          onClick={() => onSelect(schedule)}
          className={clsx(
            'flex h-6 w-full shrink-0 cursor-pointer items-center gap-1 rounded-(--radius-sm) px-1.5 text-left text-(length:--fs-caption) leading-4 font-medium',
            schedule.isCompleted && 'text-(--text-muted) line-through',
            !schedule.isCompleted &&
              (getDaysLeft(schedule.date, today) === 0
                ? 'bg-(--bg-strong) text-(--text-inverse)'
                : 'bg-(--border-default) text-(--text-default)'),
          )}
        >
          <span className="min-w-0 flex-1 truncate">{schedule.title}</span>
          {!schedule.isCompleted && (
            <span className="shrink-0">{getDdayLabel(getDaysLeft(schedule.date, today))}</span>
          )}
        </button>
      ))}
      {hiddenCount > 0 && (
        <button
          type="button"
          onClick={() => onMoreSelect(schedules)}
          className="shrink-0 cursor-pointer px-1.5 text-left text-(length:--fs-caption) leading-4 font-medium text-(--text-sub)"
        >
          +{hiddenCount}개 더 보기
        </button>
      )}
    </div>
  );
}

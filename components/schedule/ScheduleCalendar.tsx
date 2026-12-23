'use client';

import { useState } from 'react';
import { clsx } from 'clsx';
import { ChevronLeft, ChevronRight } from 'lucide-react';

import { useToast } from '@/components/common/useToast';

import { getCalendarDays, getMovedMonth, toYearMonth, WEEKDAYS } from './calendar';
import { CalendarCell } from './CalendarCell';
import { DaySchedulesModal } from './DaySchedulesModal';
import { ScheduleModal } from './ScheduleModal';

import type { DeleteSchedule, SaveSchedule, Schedule } from './types';

type ScheduleCalendarProps = {
  schedules: Schedule[];
  today: string;
  saveAction?: SaveSchedule; // 없으면 내 일정으로 저장한다
  deleteAction?: DeleteSchedule;
};

const ARROW_CLASS =
  'absolute top-1/2 max-sm:top-96 z-10 flex size-9 cursor-pointer items-center justify-center rounded-(--radius-pill) border border-(--border-default) bg-(--bg-default)';

export function ScheduleCalendar({
  schedules,
  today,
  saveAction,
  deleteAction,
}: ScheduleCalendarProps) {
  const [yearMonth, setYearMonth] = useState(() => toYearMonth(today));
  const [isCreating, setIsCreating] = useState(false);
  const [editingSchedule, setEditingSchedule] = useState<Schedule | null>(null);

  const [choosingSchedules, setChoosingSchedules] = useState<Schedule[]>([]);

  const { toast, showToast } = useToast();

  const handleCellSelect = (daySchedules: Schedule[]) => {
    if (daySchedules.length === 1) setEditingSchedule(daySchedules[0]);
    else setChoosingSchedules(daySchedules);
  };

  const handleScheduleChoose = (schedule: Schedule) => {
    setChoosingSchedules([]);
    setEditingSchedule(schedule);
  };

  const handleModalClose = () => {
    setIsCreating(false);
    setEditingSchedule(null);
  };

  return (
    <section aria-label="일정 달력" className="relative pt-(--space-md) sm:px-5">
      <div className="overflow-hidden rounded-(--radius-md)">
        <header className="flex h-15.75 items-center justify-between gap-(--space-xs) px-(--space-sm) whitespace-nowrap">
          <div className="flex items-end gap-2.5">
            <h2 className="text-(length:--fs-h2) leading-9 font-bold">D-Day</h2>
            <p className="pb-0.75 text-(length:--fs-caption) leading-4 font-medium text-(--text-sub)">
              {yearMonth.year}년 {yearMonth.month}월
            </p>
          </div>
          <button
            type="button"
            onClick={() => setIsCreating(true)}
            className="h-9.25 cursor-pointer rounded-(--radius-sm) bg-(--bg-strong) px-3.5 text-(length:--fs-body-sub) leading-5.5 font-medium text-(--text-inverse)"
          >
            + 일정 등록
          </button>
        </header>

        <div className="grid grid-cols-7 border-t border-(--border-default) bg-(--bg-sub) py-1.5 text-center text-(length:--fs-caption) leading-4 font-medium text-(--text-sub)">
          {WEEKDAYS.map((weekday) => (
            <span key={weekday}>{weekday}</span>
          ))}
        </div>

        <div className="grid grid-cols-7">
          {getCalendarDays(yearMonth).map((day) => (
            <CalendarCell
              key={day.date}
              day={day}
              today={today}
              schedules={schedules.filter((schedule) => schedule.date === day.date)}
              onSelect={handleCellSelect}
            />
          ))}
        </div>
      </div>

      <button
        type="button"
        aria-label="이전 달"
        onClick={() => setYearMonth((prev) => getMovedMonth(prev, -1))}
        className={clsx(ARROW_CLASS, '-left-3')}
      >
        <ChevronLeft className="size-4" />
      </button>
      <button
        type="button"
        aria-label="다음 달"
        onClick={() => setYearMonth((prev) => getMovedMonth(prev, 1))}
        className={clsx(ARROW_CLASS, '-right-3')}
      >
        <ChevronRight className="size-4" />
      </button>

      {(isCreating || editingSchedule) && (
        <ScheduleModal
          schedule={editingSchedule}
          today={today}
          saveAction={saveAction}
          deleteAction={deleteAction}
          onClose={handleModalClose}
          onDone={showToast}
        />
      )}
      {choosingSchedules.length > 0 && (
        <DaySchedulesModal
          schedules={choosingSchedules}
          today={today}
          onSelect={handleScheduleChoose}
          onClose={() => setChoosingSchedules([])}
        />
      )}
      {toast}
    </section>
  );
}

'use client';

import { useState } from 'react';

import { useToast } from '@/components/common/useToast';

import { BoardCell } from './BoardCell';
import { BoardHeader } from './BoardHeader';
import { getCalendarDays, getMovedMonth, toYearMonth, WEEKDAYS } from './calendar';
import { CalendarCell } from './CalendarCell';
import { DaySchedulesModal } from './DaySchedulesModal';
import { ScheduleModal } from './ScheduleModal';

import type { Schedule } from './types';

type ScheduleBoardProps = {
  schedules: Schedule[];
  today: string;
};

// 일정 화면(/mypage/schedule)의 큰 달력. 마이페이지에는 작은 달력(ScheduleCalendar)을 쓴다
export function ScheduleBoard({ schedules, today }: ScheduleBoardProps) {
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
    <section
      aria-label="일정 달력"
      className="overflow-hidden rounded-(--radius-md) border border-(--border-default)"
    >
      <BoardHeader
        yearMonth={yearMonth}
        onMove={(amount) => setYearMonth((prev) => getMovedMonth(prev, amount))}
        onToday={() => setYearMonth(toYearMonth(today))}
        onCreate={() => setIsCreating(true)}
      />
      <div className="grid grid-cols-7 border-t border-(--border-default) bg-(--bg-sub) py-(--space-xs) text-center text-(length:--fs-caption) leading-4 font-medium text-(--text-sub)">
        {WEEKDAYS.map((weekday) => (
          <span key={weekday}>{weekday}</span>
        ))}
      </div>
      <div className="grid grid-cols-7">
        {getCalendarDays(yearMonth).map((day) => {
          const daySchedules = schedules.filter(({ date }) => date === day.date);
          return (
            <div key={day.date} className="min-w-0">
              {/* 좁은 화면에서는 제목이 안 들어가므로 마이페이지와 같은 작은 칸을 쓴다 */}
              <div className="md:hidden">
                <CalendarCell
                  day={day}
                  today={today}
                  schedules={daySchedules}
                  onSelect={handleCellSelect}
                />
              </div>
              <div className="border-t border-l border-(--border-default) max-md:hidden">
                <BoardCell
                  day={day}
                  today={today}
                  schedules={daySchedules}
                  onSelect={setEditingSchedule}
                  onMoreSelect={setChoosingSchedules}
                />
              </div>
            </div>
          );
        })}
      </div>

      {(isCreating || editingSchedule) && (
        <ScheduleModal
          schedule={editingSchedule}
          today={today}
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

'use client';

import { useState } from 'react';

import { useToast } from '@/components/common/useToast';

import { getUpcomingSchedules } from './calendar';
import { ScheduleList } from './ScheduleList';
import { ScheduleModal } from './ScheduleModal';

import type { Schedule } from './types';

type UpcomingSchedulesProps = {
  schedules: Schedule[];
  today: string;
  isFull?: boolean; // 일정 화면에서는 접지 않고 모두 보여준다
};

const COLLAPSED_COUNT = 3;

export function UpcomingSchedules({ schedules, today, isFull = false }: UpcomingSchedulesProps) {
  const [editingSchedule, setEditingSchedule] = useState<Schedule | null>(null);
  const [isExpanded, setIsExpanded] = useState(false);
  const { toast, showToast } = useToast();
  const upcomingSchedules = getUpcomingSchedules(schedules, today);
  const remainingCount = upcomingSchedules.filter(({ isCompleted }) => !isCompleted).length;
  const hiddenCount = isFull ? 0 : upcomingSchedules.length - COLLAPSED_COUNT;

  return (
    <section className="flex flex-col gap-(--space-sm)">
      <header className="flex items-center justify-between">
        <h2 className="text-(length:--fs-h3) leading-7 font-medium">다가오는 일정</h2>
        <p className="px-(--space-xs) text-(length:--fs-caption) leading-4 font-medium text-(--point-purple-darkest)">
          남은 일정 {remainingCount}
        </p>
      </header>

      {upcomingSchedules.length === 0 ? (
        <p className="rounded-(--radius-sm) bg-(--bg-sub) px-6.5 py-(--space-md) text-center text-(length:--fs-body-sub) leading-5.5 text-(--text-sub)">
          다가오는 일정이 없어요.
        </p>
      ) : (
        <ScheduleList
          schedules={
            isFull || isExpanded ? upcomingSchedules : upcomingSchedules.slice(0, COLLAPSED_COUNT)
          }
          today={today}
          onSelect={setEditingSchedule}
        />
      )}

      {hiddenCount > 0 && (
        <button
          type="button"
          aria-expanded={isExpanded}
          onClick={() => setIsExpanded((prev) => !prev)}
          className="cursor-pointer self-center px-(--space-sm) text-(length:--fs-caption) leading-4 font-medium text-(--point-purple-darkest)"
        >
          {isExpanded ? '접기' : `${hiddenCount}개 더 보기`}
        </button>
      )}

      {editingSchedule && (
        <ScheduleModal
          schedule={editingSchedule}
          today={today}
          onClose={() => setEditingSchedule(null)}
          onDone={showToast}
        />
      )}
      {toast}
    </section>
  );
}

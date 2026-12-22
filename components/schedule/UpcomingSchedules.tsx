'use client';

import { useState } from 'react';

import { getDaysLeft } from './calendar';
import { DdayBadge } from './DdayBadge';
import { ScheduleModal } from './ScheduleModal';

import type { Schedule } from './types';

type UpcomingSchedulesProps = {
  schedules: Schedule[];
  today: string;
};

export function UpcomingSchedules({ schedules, today }: UpcomingSchedulesProps) {
  const [editingSchedule, setEditingSchedule] = useState<Schedule | null>(null);

  return (
    <section className="flex flex-col gap-(--space-sm)">
      <header className="flex items-center justify-between">
        <h2 className="text-(length:--fs-h3) leading-7 font-medium">다가오는 일정</h2>
        <p className="px-(--space-xs) text-(length:--fs-caption) leading-4 font-medium text-(--point-purple-darkest)">
          새 알림 {schedules.length}
        </p>
      </header>

      <ul className="flex flex-col gap-(--space-xs)">
        {schedules.map((schedule) => (
          <li key={schedule.id}>
            <button
              type="button"
              onClick={() => setEditingSchedule(schedule)}
              className="flex w-full cursor-pointer items-start gap-(--space-xs) rounded-(--radius-sm) bg-(--bg-sub) px-6.5 py-(--space-sm) text-left"
            >
              <DdayBadge daysLeft={getDaysLeft(schedule.date, today)} />
              <span className="flex flex-col gap-0.5">
                <span className="text-(length:--fs-body-sub) leading-4.5">
                  <span className={schedule.notice ? 'font-bold' : 'font-medium'}>
                    {schedule.title}
                  </span>{' '}
                  {schedule.notice}
                </span>
                <span className="text-(length:--fs-caption) leading-4 font-medium text-(--text-sub)">
                  {schedule.noticeTime}
                </span>
              </span>
            </button>
          </li>
        ))}
      </ul>

      {editingSchedule && (
        <ScheduleModal
          schedule={editingSchedule}
          today={today}
          onClose={() => setEditingSchedule(null)}
        />
      )}
    </section>
  );
}

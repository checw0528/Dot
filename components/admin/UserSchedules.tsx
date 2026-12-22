'use client';

import { useState } from 'react';

import { getDaysLeft } from '@/components/schedule/calendar';
import { DdayBadge } from '@/components/schedule/DdayBadge';
import { ScheduleModal } from '@/components/schedule/ScheduleModal';

import type { Schedule } from '@/components/schedule/types';

type UserSchedulesProps = {
  schedules: Schedule[];
  today: string;
};

export function UserSchedules({ schedules, today }: UserSchedulesProps) {
  const [editingSchedule, setEditingSchedule] = useState<Schedule | null>(null);

  return (
    <section className="flex flex-col gap-(--space-sm) pt-(--space-md)">
      <h2 className="text-(length:--fs-h3) leading-7 font-medium">다가오는 일정</h2>
      <ul className="flex flex-col gap-(--space-xs)">
        {schedules.map((schedule) => (
          <li
            key={schedule.id}
            className="flex min-h-20 gap-(--space-xs) rounded-(--radius-sm) bg-(--bg-sub) px-(--space-md) py-(--space-sm)"
          >
            <DdayBadge daysLeft={getDaysLeft(schedule.date, today)} />
            <div className="flex flex-1 flex-col gap-0.5">
              <p className="text-(length:--fs-body-sub) leading-4.5">
                <span className={schedule.notice ? 'font-bold' : 'font-medium'}>
                  {schedule.title}
                </span>{' '}
                {schedule.notice}
              </p>
              <p className="text-(length:--fs-caption) leading-4 font-medium text-(--text-sub)">
                {schedule.noticeTime}
              </p>
            </div>
            <div className="flex shrink-0 items-end gap-(--space-xs) text-(length:--fs-caption) leading-4 font-medium">
              <button
                type="button"
                onClick={() => setEditingSchedule(schedule)}
                className="cursor-pointer text-(--point-functional)"
              >
                수정
              </button>
              <button type="button" className="cursor-pointer text-(--point-error)">
                삭제
              </button>
            </div>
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

'use client';

import { useState } from 'react';

import { getUpcomingSchedules } from '@/components/schedule/calendar';
import { ScheduleModal } from '@/components/schedule/ScheduleModal';
import { ScheduleSummary } from '@/components/schedule/ScheduleSummary';

import { useAdminToast } from './AdminToastProvider';
import { ConfirmActionButton } from './ConfirmActionButton';

import type { DeleteSchedule, SaveSchedule, Schedule } from '@/components/schedule/types';

type UserSchedulesProps = {
  schedules: Schedule[];
  today: string;
  saveAction: SaveSchedule;
  deleteAction: DeleteSchedule;
};

export function UserSchedules({ schedules, today, saveAction, deleteAction }: UserSchedulesProps) {
  const [editingSchedule, setEditingSchedule] = useState<Schedule | null>(null);
  const showToast = useAdminToast();
  const upcomingSchedules = getUpcomingSchedules(schedules, today);

  return (
    <section className="flex flex-col gap-(--space-sm) pt-(--space-md)">
      <h2 className="text-(length:--fs-h3) leading-7 font-medium">다가오는 일정</h2>
      {upcomingSchedules.length === 0 && (
        <p className="rounded-(--radius-sm) bg-(--bg-sub) p-(--space-md) text-center text-(length:--fs-body-sub) leading-5.5 text-(--text-sub)">
          다가오는 일정이 없어요.
        </p>
      )}
      <ul className="flex flex-col gap-(--space-xs)">
        {upcomingSchedules.map((schedule) => (
          <li
            key={schedule.id}
            className="flex min-h-20 gap-(--space-xs) rounded-(--radius-sm) bg-(--bg-sub) px-(--space-md) py-(--space-sm)"
          >
            <ScheduleSummary schedule={schedule} today={today} />
            <div className="flex shrink-0 items-end gap-(--space-xs) text-(length:--fs-caption) leading-4 font-medium">
              <button
                type="button"
                onClick={() => setEditingSchedule(schedule)}
                className="cursor-pointer text-(--point-functional)"
              >
                수정
              </button>
              <ConfirmActionButton
                text={{
                  title: '일정을 삭제할까요?',
                  body: `'${schedule.title}' 일정이 삭제되고 되돌릴 수 없어요.`,
                  confirmLabel: '삭제',
                }}
                doneMessage="일정을 삭제했어요."
                isDanger
                action={() => deleteAction(schedule.id)}
                className="cursor-pointer text-(--point-error)"
              >
                삭제
              </ConfirmActionButton>
            </div>
          </li>
        ))}
      </ul>
      {editingSchedule && (
        <ScheduleModal
          schedule={editingSchedule}
          today={today}
          saveAction={saveAction}
          deleteAction={deleteAction}
          onClose={() => setEditingSchedule(null)}
          onDone={showToast}
        />
      )}
    </section>
  );
}

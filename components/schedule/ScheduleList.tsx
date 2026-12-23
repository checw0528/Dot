import { ScheduleSummary } from './ScheduleSummary';

import type { Schedule } from './types';

type ScheduleListProps = {
  schedules: Schedule[];
  today: string;
  onSelect: (schedule: Schedule) => void;
};

export function ScheduleList({ schedules, today, onSelect }: ScheduleListProps) {
  return (
    <ul className="flex flex-col gap-(--space-xs)">
      {schedules.map((schedule) => (
        <li key={schedule.id}>
          <button
            type="button"
            onClick={() => onSelect(schedule)}
            className="flex w-full cursor-pointer rounded-(--radius-sm) bg-(--bg-sub) px-6.5 py-(--space-sm) text-left"
          >
            <ScheduleSummary schedule={schedule} today={today} />
          </button>
        </li>
      ))}
    </ul>
  );
}

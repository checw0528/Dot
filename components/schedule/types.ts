import type { ScheduleInput, ScheduleType } from './schemas';

export type Schedule = {
  id: number;
  title: string;
  date: string; // YYYY-MM-DD
  type: ScheduleType;
  memo: string;
  isCompleted: boolean;
};

export type ScheduleFieldErrors = Partial<Record<keyof ScheduleInput, string[]>>;

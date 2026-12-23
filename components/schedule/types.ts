import type { ActionResult } from '@/components/auth/types';
import type { ScheduleInput, ScheduleType } from './schemas';

export type Schedule = {
  id: number;
  title: string;
  date: string; // YYYY-MM-DD
  type: ScheduleType;
  memo: string;
  isCompleted: boolean;
};

// 관리자 화면에서는 내 일정이 아니라 그 회원의 일정을 저장하는 함수로 바꿔 넣는다
export type SaveSchedule = (formData: FormData) => Promise<ActionResult>;
export type DeleteSchedule = (scheduleId: number) => Promise<ActionResult>;

export type ScheduleFieldErrors = Partial<Record<keyof ScheduleInput, string[]>>;

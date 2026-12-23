import { z } from 'zod';

export const SCHEDULE_TYPES = ['contest', 'certificate', 'interview', 'other'] as const;

export type ScheduleType = (typeof SCHEDULE_TYPES)[number];

export const SCHEDULE_TYPE_LABELS: Record<ScheduleType, string> = {
  contest: '공모전',
  certificate: '자격증',
  interview: '면접',
  other: '기타',
};

export const MAX_TITLE_LENGTH = 100;
export const MAX_MEMO_LENGTH = 100;

export const scheduleIdSchema = z.coerce.number().int().positive();

export const scheduleSchema = z.object({
  title: z
    .string()
    .trim()
    .min(1, { error: '제목을 입력해 주세요.' })
    .max(MAX_TITLE_LENGTH, { error: `제목은 ${MAX_TITLE_LENGTH}자까지 입력할 수 있어요.` }),
  date: z.iso.date({ error: '날짜를 선택해 주세요.' }),
  type: z.enum(SCHEDULE_TYPES, { error: '유형을 선택해 주세요.' }),
  memo: z
    .string()
    .trim()
    .max(MAX_MEMO_LENGTH, { error: `메모는 ${MAX_MEMO_LENGTH}자까지 입력할 수 있어요.` }),
  isCompleted: z.stringbool().default(false),
});

export type ScheduleInput = z.infer<typeof scheduleSchema>;

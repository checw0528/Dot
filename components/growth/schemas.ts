import { z } from 'zod';

import { MAX_SUMMARY_LENGTH } from './comparison-rules';

const dateRangeSchema = z.object({ startDate: z.iso.date(), endDate: z.iso.date() });

export const comparisonIdSchema = z.number().int().positive();

export const comparisonSchema = z.object({
  before: dateRangeSchema,
  after: dateRangeSchema,
  summary: z
    .string()
    .trim()
    .max(MAX_SUMMARY_LENGTH, {
      error: `변화 요약은 ${MAX_SUMMARY_LENGTH}자까지 입력할 수 있어요.`,
    }),
});

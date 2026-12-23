import { z } from 'zod';

export const markReadSchema = z.object({
  notificationId: z.number().int().positive({ error: '올바른 알림 정보가 아닙니다.' }),
});

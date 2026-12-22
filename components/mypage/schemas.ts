import { z } from 'zod';

export const passwordChangeSchema = z
  .object({
    currentPassword: z.string().min(1, { error: '현재 비밀번호를 입력해 주세요.' }),
    newPassword: z.string().regex(/^(?=.*[A-Za-z])(?=.*\d).{8,}$/, {
      error: '영문과 숫자를 포함해 8자 이상 입력해 주세요.',
    }),
    newPasswordConfirm: z.string().min(1, { error: '새 비밀번호를 한 번 더 입력해 주세요.' }),
  })
  .refine((input) => input.newPassword !== input.currentPassword, {
    path: ['newPassword'],
    error: '현재 비밀번호와 동일한 비밀번호로 변경할 수 없어요.',
  })
  .refine((input) => input.newPassword === input.newPasswordConfirm, {
    path: ['newPasswordConfirm'],
    error: '비밀번호가 일치하지 않아요.',
    when: () => true, // 다른 칸에 오류가 있어도 비밀번호 일치 여부를 함께 검사
  });

export type PasswordChangeInput = z.infer<typeof passwordChangeSchema>;

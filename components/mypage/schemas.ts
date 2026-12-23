import { z } from 'zod';

import { nicknameSchema } from '@/components/auth/schemas';

export const GRADE_OPTIONS = [
  '1학년 재학',
  '2학년 재학',
  '3학년 재학',
  '4학년 재학',
  '휴학',
  '졸업',
] as const;

export const BANNER_ICON_IDS = [
  'leaf',
  'sparkle',
  'palette',
  'code',
  'idea',
  'heart',
  'star',
  'none',
] as const;

export type BannerIconId = (typeof BANNER_ICON_IDS)[number];

// profile-assets 버킷의 제한과 같게 맞춘다
export const MAX_IMAGE_BYTES = 10 * 1024 * 1024;
export const IMAGE_EXTENSIONS: Record<string, string> = {
  'image/jpeg': 'jpg',
  'image/png': 'png',
  'image/webp': 'webp',
};

const textSchema = (maxLength: number) =>
  z
    .string()
    .trim()
    .max(maxLength, { error: `${maxLength}자까지 입력할 수 있어요.` });

// 닉네임 말고는 비워 둘 수 있다
export const profileSchema = z.object({
  nickname: nicknameSchema,
  bio: textSchema(100),
  schoolMajor: textSchema(60),
  gradeStatus: z.enum(['', ...GRADE_OPTIONS], { error: '목록에서 골라 주세요.' }),
  field: textSchema(30),
  job: textSchema(30),
  bannerIcon: z.enum(BANNER_ICON_IDS),
});

export type ProfileInput = z.infer<typeof profileSchema>;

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

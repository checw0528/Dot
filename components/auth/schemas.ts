import { z } from 'zod';

export const NICKNAME_ERROR =
  '이미 사용 중이거나 사용할 수 없는 닉네임이에요.\n(2~16자, / ? # 불가 · 대소문자 구분 없음)';

const emailSchema = z
  .string()
  .trim()
  .min(1, { error: '이메일을 입력해 주세요.' })
  .pipe(z.email({ error: '올바른 이메일 형식이 아니에요.' }));

// '..'은 /users/.. 주소가 다른 화면으로 풀려서 막는다 ('.'은 2자 미만이라 이미 막힌다)
export const nicknameSchema = z
  .string()
  .trim()
  .regex(/^(?!\.\.$)[^/?#]{2,16}$/, { error: NICKNAME_ERROR });

const newPasswordSchema = z.string().regex(/^(?=.*[A-Za-z])(?=.*\d).{8,}$/, {
  error: '비밀번호는 영문과 숫자를 포함해 8자 이상이어야 해요.',
});

export const loginSchema = z.object({
  email: emailSchema,
  password: z.string().min(1, { error: '비밀번호를 입력해 주세요.' }),
});

export type LoginInput = z.infer<typeof loginSchema>;

export const signupSchema = z
  .object({
    email: emailSchema,
    nickname: nicknameSchema,
    password: newPasswordSchema,
    passwordConfirm: z.string().min(1, { error: '비밀번호를 한 번 더 입력해 주세요.' }),
    terms: z.literal('on', {
      error: '이용약관 및 개인정보처리방침에 동의해야 가입할 수 있어요.',
    }),
  })
  .refine((input) => input.password === input.passwordConfirm, {
    path: ['passwordConfirm'],
    error: '비밀번호가 일치하지 않아요.',
    when: () => true, // 다른 칸에 오류가 있어도 비밀번호 일치 여부를 함께 검사
  });

export type SignupInput = z.infer<typeof signupSchema>;

export const forgotPasswordSchema = z.object({ email: emailSchema });

export type ForgotPasswordInput = z.infer<typeof forgotPasswordSchema>;

export const resetPasswordSchema = z
  .object({
    password: newPasswordSchema,
    passwordConfirm: z.string().min(1, { error: '새 비밀번호를 한 번 더 입력해 주세요.' }),
  })
  .refine((input) => input.password === input.passwordConfirm, {
    path: ['passwordConfirm'],
    error: '비밀번호가 일치하지 않아요.',
    when: () => true, // 다른 칸에 오류가 있어도 비밀번호 일치 여부를 함께 검사
  });

export type ResetPasswordInput = z.infer<typeof resetPasswordSchema>;

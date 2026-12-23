import type { ForgotPasswordInput, LoginInput, ResetPasswordInput, SignupInput } from './schemas';

export type ActionResult =
  { ok: true } | { ok: false; message: string; fieldErrors?: Record<string, string[]> };

export type LoginFieldErrors = Partial<Record<keyof LoginInput, string[]>>;
export type SignupFieldErrors = Partial<Record<keyof SignupInput, string[]>>;
export type ForgotPasswordFieldErrors = Partial<Record<keyof ForgotPasswordInput, string[]>>;
export type ResetPasswordFieldErrors = Partial<Record<keyof ResetPasswordInput, string[]>>;

import type { LoginInput, SignupInput } from './schemas';

export type ActionResult =
  { ok: true } | { ok: false; message: string; fieldErrors?: Record<string, string[]> };

export type LoginFieldErrors = Partial<Record<keyof LoginInput, string[]>>;
export type SignupFieldErrors = Partial<Record<keyof SignupInput, string[]>>;

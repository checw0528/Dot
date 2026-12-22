import type { SignupInput } from './schemas';

export type SignupFieldErrors = Partial<Record<keyof SignupInput, string[]>>;

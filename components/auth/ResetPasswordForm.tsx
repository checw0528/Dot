'use client';

import { startTransition, useActionState, useState } from 'react';
import Link from 'next/link';
import { CircleCheck, Lock, RotateCcwKey, ShieldCheck } from 'lucide-react';
import { z } from 'zod';

import { ROUTES } from '@/lib/routes';

import { resetPassword } from './actions';
import { AuthLayout } from './AuthLayout';
import { FieldError } from './FieldError';
import { PasswordField } from './PasswordField';
import { runAction } from './run-action';
import { resetPasswordSchema } from './schemas';

import type { ChangeEvent, SubmitEvent } from 'react';
import type { ActionResult, ResetPasswordFieldErrors } from './types';

type ResetPasswordFormProps = {
  email: string;
};

const PASSWORD_RULES = ['8자 이상', '영문·숫자 포함'];

export function ResetPasswordForm({ email }: ResetPasswordFormProps) {
  const [result, submitAction, isPending] = useActionState(submitPassword, null);
  const [fieldErrors, setFieldErrors] = useState<ResetPasswordFieldErrors>({});

  async function submitPassword(prev: ActionResult | null, formData: FormData) {
    return runAction(() => resetPassword(prev, formData));
  }

  const handleSubmit = (event: SubmitEvent<HTMLFormElement>) => {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const parsed = resetPasswordSchema.safeParse(Object.fromEntries(formData));
    setFieldErrors(parsed.success ? {} : z.flattenError(parsed.error).fieldErrors);
    if (parsed.success) startTransition(() => submitAction(formData));
  };

  const handleChange = (event: ChangeEvent<HTMLFormElement>) => {
    const { name } = event.target;
    setFieldErrors((prev) => ({ ...prev, [name]: undefined }));
  };

  return (
    <AuthLayout backHref={ROUTES.login}>
      <section className="flex flex-col gap-5 rounded-2xl border border-(--border-default) bg-(--bg-default) p-(--space-md) text-(length:--fs-body-sub)">
        <div className="flex flex-col gap-3">
          <div className="flex size-11 items-center justify-center text-(--text-default)">
            <RotateCcwKey className="size-6" />
          </div>
          <div className="flex flex-col gap-1">
            <h1 className="text-(length:--fs-h2) leading-9 font-medium text-(--text-default)">
              새 비밀번호 설정
            </h1>
            <p className="leading-5.5 text-(--text-sub)">
              {email} 계정에 사용할 새 비밀번호를 입력해 주세요.
            </p>
          </div>
        </div>

        <form
          method="post"
          noValidate
          onSubmit={handleSubmit}
          onChange={handleChange}
          className="flex flex-col gap-(--space-sm)"
        >
          <div className="flex flex-col gap-(--space-xs)">
            <PasswordField
              id="password"
              label="새 비밀번호"
              placeholder="8자 이상 영문, 숫자 조합"
              icon={<Lock className="size-4.5 shrink-0" />}
              errorMessage={fieldErrors.password?.[0]}
            />
            <ul className="flex gap-3 text-(length:--fs-caption) leading-4.5 text-(--text-default)">
              {PASSWORD_RULES.map((rule) => (
                <li key={rule} className="flex items-center gap-1">
                  <CircleCheck className="size-3.75" />
                  {rule}
                </li>
              ))}
            </ul>
          </div>

          <PasswordField
            id="passwordConfirm"
            label="새 비밀번호 확인"
            placeholder="새 비밀번호를 한 번 더 입력해 주세요"
            icon={<ShieldCheck className="size-4.5 shrink-0" />}
            errorMessage={fieldErrors.passwordConfirm?.[0]}
          />

          {!isPending && result?.ok === false && (
            <FieldError id="reset-password-error" message={result.message} />
          )}

          <div className="flex gap-(--space-xs) pt-1 leading-5.5 font-medium">
            <Link
              href={ROUTES.login}
              className="flex h-10.5 items-center rounded-lg border border-(--border-default) px-(--space-sm) text-(--text-default)"
            >
              취소
            </Link>
            <button
              type="submit"
              disabled={isPending}
              className="h-10.5 flex-1 cursor-pointer rounded-lg bg-(--point-purple-dark) text-(--text-inverse) disabled:cursor-default disabled:opacity-60"
            >
              {isPending ? '변경하는 중이에요' : '비밀번호 재설정 완료'}
            </button>
          </div>
        </form>
      </section>
    </AuthLayout>
  );
}

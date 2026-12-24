'use client';

import { startTransition, useActionState, useState } from 'react';
import { Mail } from 'lucide-react';
import { z } from 'zod';

import { ROUTES } from '@/lib/routes';

import { sendPasswordResetEmail } from './actions';
import { AuthLayout } from './AuthLayout';
import { FieldError } from './FieldError';
import { runAction } from './run-action';
import { forgotPasswordSchema } from './schemas';

import type { ChangeEvent, SubmitEvent } from 'react';
import type { ActionResult, ForgotPasswordFieldErrors } from './types';

const FORM_ID = 'forgot-password-form';

export function ForgotPasswordForm() {
  const [result, submitAction, isPending] = useActionState(submitEmail, null);
  const [fieldErrors, setFieldErrors] = useState<ForgotPasswordFieldErrors>({});

  async function submitEmail(prev: ActionResult | null, formData: FormData) {
    return runAction(() => sendPasswordResetEmail(prev, formData));
  }

  const handleSubmit = (event: SubmitEvent<HTMLFormElement>) => {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const parsed = forgotPasswordSchema.safeParse(Object.fromEntries(formData));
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
            <Mail className="size-6" />
          </div>
          <div className="flex flex-col gap-1">
            <h1 className="text-(length:--fs-h2) leading-9 font-medium text-(--text-default)">
              비밀번호 찾기
            </h1>
            <p className="leading-5.5 text-(--text-sub)">
              가입하신 이메일 주소를 입력하시면 비밀번호를 새로 설정할 수 있는 인증 링크를
              보내드려요.
            </p>
          </div>
        </div>

        <form
          id={FORM_ID}
          method="post"
          noValidate
          onSubmit={handleSubmit}
          onChange={handleChange}
          className="flex flex-col gap-(--space-sm)"
        >
          <div className="flex flex-col gap-1">
            <label htmlFor="email" className="leading-4 font-bold text-(--text-sub)">
              이메일 주소
            </label>
            <div className="input-box has-aria-invalid:border-(--point-error)! has-aria-invalid:bg-(--point-error-bg)!">
              <Mail className="size-4.5 shrink-0" />
              <input
                id="email"
                name="email"
                type="email"
                autoComplete="email"
                placeholder="seoyeon.ux@university.kr"
                aria-invalid={fieldErrors.email ? true : undefined}
                aria-describedby={fieldErrors.email ? 'email-error email-help' : 'email-help'}
              />
            </div>
            <FieldError id="email-error" message={fieldErrors.email?.[0]} />
            <p id="email-help" className="text-(length:--fs-caption) leading-4.5 text-(--text-sub)">
              프로필 설정에 등록된 로그인 이메일을 입력해 주세요.
            </p>
          </div>

          <button
            type="submit"
            disabled={isPending}
            className="h-10.5 cursor-pointer rounded-lg bg-(--point-purple-dark) leading-5.5 font-medium text-(--text-inverse) disabled:cursor-default disabled:opacity-60"
          >
            {isPending ? '보내는 중이에요' : '재설정 링크 보내기'}
          </button>
          {!isPending && result?.ok === false && (
            <FieldError id="forgot-password-error" message={result.message} />
          )}
          {!isPending && result?.ok && (
            <p role="status" className="leading-5.5 text-(--text-default)">
              가입된 이메일이라면 재설정 링크를 보냈어요. 지금 이 브라우저에서 메일의 링크를 열어
              주세요.
            </p>
          )}
        </form>

        <div className="flex flex-wrap items-center justify-between gap-1 border-t border-(--border-default) pt-3 text-(length:--fs-caption) leading-4.5">
          <p className="text-(--text-default)">메일이 오지 않았나요?</p>
          <button
            type="submit"
            form={FORM_ID}
            disabled={isPending}
            className="cursor-pointer font-medium text-(--text-link) disabled:cursor-default disabled:opacity-60"
          >
            인증 메일 다시 보내기
          </button>
        </div>
      </section>
    </AuthLayout>
  );
}

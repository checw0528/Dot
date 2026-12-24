'use client';

import { startTransition, useActionState, useState } from 'react';
import Link from 'next/link';
import { z } from 'zod';

import { signup } from './actions';
import { AuthLayout } from './AuthLayout';
import { ROUTES } from './auth-routes';
import { FieldError } from './FieldError';
import { NicknameField } from './NicknameField';
import { PasswordField } from './PasswordField';
import { runFormAction } from './run-form-action';
import { signupSchema } from './schemas';
import { SignupMailNotice } from './SignupMailNotice';
import { TermsAgreement } from './TermsAgreement';

import type { ChangeEvent, SubmitEvent } from 'react';
import type { ActionResult, SignupFieldErrors } from './types';

export function SignupForm() {
  const [fieldErrors, setFieldErrors] = useState<SignupFieldErrors>({});
  const [result, submitAction, isPending] = useActionState(submitSignup, null);

  async function submitSignup(prev: ActionResult | null, formData: FormData) {
    const nextResult = await runFormAction(signup, prev, formData);
    if (!nextResult.ok) setFieldErrors(nextResult.fieldErrors ?? {});
    return nextResult;
  }

  const handleSubmit = (event: SubmitEvent<HTMLFormElement>) => {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const parsed = signupSchema.safeParse(Object.fromEntries(formData));
    setFieldErrors(parsed.success ? {} : z.flattenError(parsed.error).fieldErrors);
    if (parsed.success) startTransition(() => submitAction(formData));
  };

  // 고치기 시작한 칸의 오류만 지운다
  const handleChange = (event: ChangeEvent<HTMLFormElement>) => {
    const { name } = event.target;
    setFieldErrors((prev) => ({ ...prev, [name]: undefined }));
  };

  if (result?.ok) return <SignupMailNotice />;

  return (
    <AuthLayout backHref={ROUTES.login}>
      <section className="flex flex-col gap-(--space-md) rounded-lg border border-(--border-default) bg-(--bg-default) p-(--space-md) text-(length:--fs-body-sub) md:p-8">
        <div className="flex flex-col gap-1">
          <Link
            href={ROUTES.feed}
            className="self-start text-(length:--fs-h4) leading-6 font-bold text-(--text-default)"
          >
            DOT
          </Link>
          <h1 className="text-(length:--fs-h2) leading-9 font-bold text-(--text-default)">
            회원가입
          </h1>
          <p className="leading-5.5 text-(--text-sub)">
            나만의 포트폴리오와 성장 기록을 시작해 보세요.
          </p>
        </div>

        <form
          method="post"
          noValidate
          onSubmit={handleSubmit}
          onChange={handleChange}
          className="flex flex-col gap-(--space-sm)"
        >
          <div className="flex flex-col gap-1">
            <label htmlFor="email" className="leading-5 font-bold text-(--text-sub)">
              이메일
            </label>
            <div>
              <input
                id="email"
                name="email"
                type="email"
                autoComplete="email"
                placeholder="name@university.ac.kr"
                aria-invalid={fieldErrors.email ? true : undefined}
                aria-describedby={fieldErrors.email ? 'email-error' : undefined}
                className="input aria-invalid:bg-(--point-error-bg)!"
              />
              <FieldError id="email-error" message={fieldErrors.email?.[0]} />
            </div>
          </div>

          <NicknameField
            errorMessage={fieldErrors.nickname?.[0]}
            onErrorChange={(messages) =>
              setFieldErrors((prev) => ({ ...prev, nickname: messages }))
            }
          />

          <PasswordField
            id="password"
            label="비밀번호"
            placeholder="영문, 숫자 포함 8자 이상"
            errorMessage={fieldErrors.password?.[0]}
          />
          <PasswordField
            id="passwordConfirm"
            label="비밀번호 확인"
            placeholder="비밀번호를 한 번 더 입력해 주세요"
            errorMessage={fieldErrors.passwordConfirm?.[0]}
          />
          <TermsAgreement errorMessage={fieldErrors.terms?.[0]} />

          <div>
            <button
              type="submit"
              disabled={isPending}
              className="h-11.5 w-full cursor-pointer rounded-(--radius-sm) bg-(--point-purple-dark) leading-5 font-bold text-(--text-inverse) disabled:cursor-default disabled:opacity-60"
            >
              {isPending ? '가입하는 중이에요' : '회원가입 완료'}
            </button>
            {!isPending && result?.ok === false && (
              <FieldError id="signup-error" message={result.message} />
            )}
          </div>
        </form>

        <p className="flex justify-center gap-1 border-t border-(--point-purple) pt-(--space-sm) leading-5.5 text-(--text-muted)">
          이미 계정이 있으신가요?
          <Link href={ROUTES.login} className="font-bold text-(--text-default)">
            로그인
          </Link>
        </p>
      </section>
    </AuthLayout>
  );
}

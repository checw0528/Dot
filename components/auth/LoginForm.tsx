'use client';

import { startTransition, useActionState, useState } from 'react';
import Link from 'next/link';
import { ArrowLeft, Check } from 'lucide-react';
import { z } from 'zod';

import { login } from './actions';
import { ROUTES } from './auth-routes';
import { FieldError } from './FieldError';
import { PasswordField } from './PasswordField';
import { runFormAction } from './run-form-action';
import { loginSchema } from './schemas';

import type { ChangeEvent, SubmitEvent } from 'react';
import type { ActionResult, LoginFieldErrors } from './types';

export function LoginForm() {
  const [result, submitAction, isPending] = useActionState(submitLogin, null);
  const [fieldErrors, setFieldErrors] = useState<LoginFieldErrors>({});

  async function submitLogin(prev: ActionResult | null, formData: FormData) {
    return runFormAction(login, prev, formData);
  }

  const handleSubmit = (event: SubmitEvent<HTMLFormElement>) => {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const parsed = loginSchema.safeParse(Object.fromEntries(formData));
    setFieldErrors(parsed.success ? {} : z.flattenError(parsed.error).fieldErrors);
    if (!parsed.success) return;

    // 로그인이 필요한 화면에서 왔으면 로그인 후 그 화면으로 돌아간다 (proxy.ts가 next를 붙여 준다)
    formData.set('next', new URLSearchParams(window.location.search).get('next') ?? '');
    startTransition(() => submitAction(formData));
  };

  // 고치기 시작한 칸의 오류만 지운다
  const handleChange = (event: ChangeEvent<HTMLFormElement>) => {
    const { name } = event.target;
    setFieldErrors((prev) => ({ ...prev, [name]: undefined }));
  };

  return (
    <main className="flex flex-1 items-center justify-center bg-(--bg-sub) px-(--page-padding-x) py-(--space-lg)">
      <div className="relative flex w-full max-w-105 flex-col gap-(--space-sm)">
        <Link
          href={ROUTES.feed}
          aria-label="뒤로가기"
          className="flex size-10 items-center justify-center rounded-(--radius-pill) border border-(--text-muted) bg-(--point-purple) text-(--text-inverse) md:absolute md:top-0 md:right-full md:mr-10"
        >
          <ArrowLeft className="size-4" />
        </Link>

        <section className="flex min-h-159.25 flex-col gap-(--space-md) rounded-lg border border-(--border-default) bg-(--bg-default) p-(--space-md) text-(length:--fs-body-sub) md:p-8">
          <Link
            href={ROUTES.feed}
            className="self-start text-(length:--fs-h4) leading-6.5 font-bold text-(--text-default)"
          >
            DOT
          </Link>

          <div className="flex flex-col gap-1">
            <h1 className="text-(length:--fs-h2) leading-8 font-bold text-(--text-default)">
              LOGIN
            </h1>
            <p className="leading-5.5 text-(--text-sub)">
              포트폴리오와 성장 기록을 이어서 관리해요.
            </p>
          </div>

          <div className="flex flex-col gap-3">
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

              <PasswordField
                id="password"
                label="비밀번호"
                placeholder="비밀번호를 입력해 주세요"
                autoComplete="current-password"
                errorMessage={fieldErrors.password?.[0]}
              />

              <div className="flex items-center justify-between">
                <label className="relative flex cursor-pointer items-center gap-(--space-xs) leading-5.5 text-(--text-sub)">
                  <input
                    type="checkbox"
                    name="keepLogin"
                    className="peer size-4 cursor-pointer appearance-none rounded-sm border border-(--border-default) bg-(--bg-default) checked:border-(--point-purple-dark) checked:bg-(--point-purple-dark)"
                  />
                  <Check className="pointer-events-none absolute left-0 hidden size-4 text-(--text-inverse) peer-checked:block" />
                  로그인 상태 유지
                </label>
                <Link
                  href={ROUTES.forgotPassword}
                  className="text-(length:--fs-caption) leading-4 font-medium text-(--point-functional)"
                >
                  비밀번호 찾기
                </Link>
              </div>

              <div>
                <button
                  type="submit"
                  disabled={isPending}
                  className="h-9 w-full cursor-pointer rounded-(--radius-sm) bg-(--point-purple-dark) leading-5 font-semibold text-(--text-inverse) disabled:cursor-default disabled:opacity-60"
                >
                  {isPending ? '로그인 중이에요' : '로그인하기'}
                </button>
                {!isPending && result?.ok === false && (
                  <FieldError id="login-error" message={result.message} />
                )}
              </div>
            </form>

            <p className="flex justify-center gap-1 border-t border-(--point-purple) pt-(--space-sm) leading-5.5 text-(--text-muted)">
              아직 계정이 없으신가요?
              <Link href={ROUTES.signup} className="font-semibold text-(--text-default)">
                회원가입
              </Link>
            </p>
          </div>
        </section>
      </div>
    </main>
  );
}

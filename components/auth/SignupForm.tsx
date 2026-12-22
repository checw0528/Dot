'use client';

import { useState } from 'react';
import Link from 'next/link';
import { z } from 'zod';

import { AuthLayout } from './AuthLayout';
import { ROUTES } from './auth-routes';
import { FieldError } from './FieldError';
import { PasswordField } from './PasswordField';
import { signupSchema } from './schemas';
import { TermsAgreement } from './TermsAgreement';

import type { ChangeEvent, SubmitEvent } from 'react';
import type { SignupFieldErrors } from './types';

// 입력값 검사만 한다. 가입 처리와 이메일·닉네임 중복 확인은 아직 연결하지 않았다
export function SignupForm() {
  const [fieldErrors, setFieldErrors] = useState<SignupFieldErrors>({});

  const handleSubmit = (event: SubmitEvent<HTMLFormElement>) => {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const parsed = signupSchema.safeParse(Object.fromEntries(formData));
    setFieldErrors(parsed.success ? {} : z.flattenError(parsed.error).fieldErrors);
    // TODO: 검사를 통과하면 여기서 회원가입 Server Action을 호출한다
  };

  // 고치기 시작한 칸의 오류만 지운다
  const handleChange = (event: ChangeEvent<HTMLFormElement>) => {
    const { name } = event.target;
    setFieldErrors((prev) => ({ ...prev, [name]: undefined }));
  };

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

          <div className="flex flex-col gap-1">
            <label htmlFor="nickname" className="leading-5 font-bold text-(--text-sub)">
              닉네임
            </label>
            <div className="flex gap-(--space-xs)">
              <input
                id="nickname"
                name="nickname"
                type="text"
                autoComplete="nickname"
                placeholder="예: seoyeon_ux"
                aria-invalid={fieldErrors.nickname ? true : undefined}
                aria-describedby={fieldErrors.nickname ? 'nickname-error' : 'nickname-help'}
                className="input aria-invalid:bg-(--point-error-bg)!"
              />
              <button
                type="button"
                className="shrink-0 cursor-pointer rounded-(--radius-sm) bg-(--point-purple) px-(--space-sm) leading-5 font-bold text-(--text-inverse)"
              >
                중복 확인
              </button>
            </div>
            {fieldErrors.nickname ? (
              <FieldError id="nickname-error" message={fieldErrors.nickname?.[0]} />
            ) : (
              <p
                id="nickname-help"
                className="text-(length:--fs-caption) leading-4 text-(--text-sub)"
              >
                닉네임은 개인 블로그 주소(/users/닉네임)로 사용돼요.
              </p>
            )}
          </div>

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

          <button
            type="submit"
            className="h-11.5 cursor-pointer rounded-(--radius-sm) bg-(--point-purple-dark) leading-5 font-bold text-(--text-inverse)"
          >
            회원가입 완료
          </button>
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

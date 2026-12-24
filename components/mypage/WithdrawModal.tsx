'use client';

import { useState, useTransition } from 'react';
import Link from 'next/link';
import { serializeCookieHeader } from '@supabase/ssr';
import { Check, TriangleAlert, X } from 'lucide-react';
import { z } from 'zod';

import { FieldError } from '@/components/auth/FieldError';
import { ROUTES } from '@/lib/routes';
import { SESSION_ONLY_COOKIE } from '@/lib/supabase/session-only';

import { Modal } from './Modal';

import type { SubmitEvent } from 'react';

const ACCOUNT_HREF = `${ROUTES.profile}?tab=account`;

const WITHDRAW_FAILED = '탈퇴하지 못했어요. 잠시 후 다시 시도해 주세요.';
const RESULT_UNKNOWN = '탈퇴됐는지 확인하지 못했어요. 새로고침해서 로그인 상태를 확인해 주세요.';

const responseSchema = z.object({
  ok: z.boolean(),
  message: z.string().optional(),
  fieldErrors: z.object({ password: z.array(z.string()).optional() }).optional(),
});

type WithdrawError = { password?: string; form?: string };

export function WithdrawModal() {
  const [password, setPassword] = useState('');
  const [isAgreed, setIsAgreed] = useState(false);
  const [error, setError] = useState<WithdrawError>({});
  const [isPending, startWithdrawing] = useTransition();

  const handleSubmit = (event: SubmitEvent<HTMLFormElement>) => {
    event.preventDefault();
    startWithdrawing(async () => {
      const nextError = await requestWithdraw(password);
      setError(nextError ?? {});
      if (nextError) return;

      document.cookie = serializeCookieHeader(SESSION_ONLY_COOKIE, '', { path: '/', maxAge: 0 });
      // 로그인 정보는 API가 이미 지웠다. 화면에 남은 내 정보까지 없애려고 페이지를 새로 연다
      // eslint-disable-next-line @next/next/no-location-assign-relative-destination -- 일부러 새로 연다
      window.location.assign(`${ROUTES.login}?withdrawn=true`);
    });
  };

  return (
    <Modal
      label="회원 탈퇴"
      closeHref={ACCOUNT_HREF}
      isLocked={isPending}
      className="max-w-148 rounded-(--radius-md)"
    >
      <form
        method="post"
        noValidate
        onSubmit={handleSubmit}
        className="flex min-h-147 flex-col px-(--space-md) py-(--space-md) text-(length:--fs-body-sub)"
      >
        <header className="flex items-center justify-between">
          <h2 className="flex items-center gap-(--space-md) pl-3 text-(length:--fs-h3) leading-7.5 font-bold">
            <TriangleAlert className="size-5.5 text-(--point-error)" />
            정말 탈퇴하시겠어요?
          </h2>
          <Link
            href={ACCOUNT_HREF}
            scroll={false}
            aria-label="창 닫기"
            aria-disabled={isPending}
            className="p-(--space-xs) aria-disabled:pointer-events-none aria-disabled:opacity-60"
          >
            <X className="size-4 text-(--text-sub)" />
          </Link>
        </header>

        <div className="flex flex-col gap-(--space-sm) pt-(--space-lg) pb-10 sm:px-3.5">
          <div className="flex min-h-45 flex-col justify-center gap-(--space-md) rounded-lg border border-(--point-error) bg-(--point-error-bg) p-(--space-sm) text-center leading-5.5 text-(--point-error)">
            <p className="font-medium">
              탈퇴하면 계정을 되돌릴 수 없어요. 탈퇴 전에 아래 내용을 꼭 확인해 주세요.
            </p>
            <p>
              공개 게시글과 댓글은 &apos;탈퇴한 사용자&apos;로 남고, 그 외 정보는 모두 삭제돼요.
              <br />
              남기고 싶지 않은 글은 탈퇴 전에 직접 삭제해 주세요.
            </p>
          </div>

          <label className="flex flex-col gap-1 pt-3.5">
            <span className="text-(length:--fs-caption) leading-4 font-medium">
              본인 확인을 위해 비밀번호를 입력해 주세요
            </span>
            <input
              type="password"
              name="password"
              autoComplete="current-password"
              placeholder="비밀번호를 입력해 주세요"
              value={password}
              onChange={(event) => {
                setPassword(event.target.value);
                setError({});
              }}
              aria-invalid={error.password ? true : undefined}
              aria-describedby={error.password ? 'withdraw-password-error' : undefined}
              className="input aria-invalid:bg-(--point-error-bg)!"
            />
            <FieldError id="withdraw-password-error" message={error.password} />
          </label>

          <label className="flex cursor-pointer items-start gap-(--space-xs) leading-5.5">
            <span className="relative mt-0.75 flex shrink-0">
              <input
                type="checkbox"
                checked={isAgreed}
                onChange={(event) => setIsAgreed(event.target.checked)}
                className="size-4 cursor-pointer appearance-none rounded-(--radius-pill) border border-(--text-sub)"
              />
              {isAgreed && (
                <Check
                  strokeWidth={3}
                  className="pointer-events-none absolute -top-1.5 left-0 size-5.5"
                />
              )}
            </span>
            안내 사항을 모두 확인했으며, 계정 및 데이터 영구 삭제에 동의합니다.
          </label>
        </div>

        <div className="pb-(--space-xs) sm:px-3.5">
          <FieldError id="withdraw-form-error" message={error.form} />
        </div>
        <footer className="flex justify-end gap-(--space-xs) border-t border-(--border-default) pt-(--space-sm) leading-5 font-medium sm:pr-3.5">
          <Link
            href={ACCOUNT_HREF}
            scroll={false}
            aria-disabled={isPending}
            className="flex h-9.5 items-center rounded-lg border border-(--border-default) px-(--space-md) aria-disabled:pointer-events-none aria-disabled:opacity-60"
          >
            취소
          </Link>
          <button
            type="submit"
            disabled={!password || !isAgreed || isPending}
            className="h-9.5 cursor-pointer rounded-lg bg-(--point-error) px-(--space-md) text-(--text-inverse) disabled:cursor-not-allowed disabled:bg-(--bg-sub) disabled:text-(--text-sub)"
          >
            {isPending ? '탈퇴하는 중이에요' : '회원 탈퇴'}
          </button>
        </footer>
      </form>
    </Modal>
  );
}

// 성공하면 null, 실패하면 어디에 어떤 안내를 보여줄지 돌려준다
async function requestWithdraw(password: string): Promise<WithdrawError | null> {
  try {
    const response = await fetch(ROUTES.withdrawApi, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ password, agreed: true }),
    });
    const parsed = responseSchema.safeParse(await response.json());
    if (!parsed.success) return { form: WITHDRAW_FAILED };
    if (parsed.data.ok) return null;

    const passwordError = parsed.data.fieldErrors?.password?.[0];
    if (passwordError) return { password: passwordError };
    return { form: parsed.data.message ?? WITHDRAW_FAILED };
  } catch (error) {
    // 응답을 못 받았을 뿐 서버에서는 처리됐을 수도 있다
    console.error('[requestWithdraw]', error);
    return { form: RESULT_UNKNOWN };
  }
}

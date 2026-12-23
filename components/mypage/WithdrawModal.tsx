'use client';

import { useState, useTransition } from 'react';
import Link from 'next/link';
import { Check, TriangleAlert, X } from 'lucide-react';
import { z } from 'zod';

import { logout } from '@/components/auth/actions';
import { FieldError } from '@/components/auth/FieldError';

import { Modal } from './Modal';
import { ROUTES } from './mypage-routes';

import type { SubmitEvent } from 'react';

const ACCOUNT_HREF = `${ROUTES.profile}?tab=account`;

const WITHDRAW_FAILED = '탈퇴하지 못했어요. 잠시 후 다시 시도해 주세요.';

const responseSchema = z.object({ ok: z.boolean(), message: z.string().optional() });

export function WithdrawModal() {
  const [isAgreed, setIsAgreed] = useState(false);
  const [error, setError] = useState('');
  const [isPending, startWithdrawing] = useTransition();

  const handleSubmit = (event: SubmitEvent<HTMLFormElement>) => {
    event.preventDefault();
    const password = new FormData(event.currentTarget).get('password');
    if (!password) {
      setError('비밀번호를 입력해 주세요.');
      return;
    }

    startWithdrawing(async () => {
      const errorMessage = await requestWithdraw(String(password));
      setError(errorMessage);
      if (!errorMessage) await logout(); // 남아 있는 로그인 정보를 지우고 로그인 화면으로 간다
    });
  };

  return (
    <Modal label="회원 탈퇴" closeHref={ACCOUNT_HREF} className="max-w-148 rounded-(--radius-md)">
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
          <Link href={ACCOUNT_HREF} scroll={false} aria-label="창 닫기" className="p-(--space-xs)">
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
              onChange={() => setError('')}
              aria-invalid={error ? true : undefined}
              aria-describedby={error ? 'withdraw-error' : undefined}
              className="input aria-invalid:bg-(--point-error-bg)!"
            />
            <FieldError id="withdraw-error" message={error} />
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

        <footer className="flex justify-end gap-(--space-xs) border-t border-(--border-default) pt-(--space-sm) leading-5 font-medium sm:pr-3.5">
          <Link
            href={ACCOUNT_HREF}
            scroll={false}
            className="flex h-9.5 items-center rounded-lg border border-(--border-default) px-(--space-md)"
          >
            취소
          </Link>
          <button
            type="submit"
            disabled={!isAgreed || isPending}
            className="h-9.5 cursor-pointer rounded-lg bg-(--point-error) px-(--space-md) text-(--text-inverse) disabled:cursor-not-allowed disabled:bg-(--bg-sub) disabled:text-(--text-sub)"
          >
            {isPending ? '탈퇴하는 중이에요' : '회원 탈퇴'}
          </button>
        </footer>
      </form>
    </Modal>
  );
}

// 성공하면 빈 글자, 실패하면 보여줄 안내 문구를 돌려준다
async function requestWithdraw(password: string) {
  try {
    const response = await fetch(ROUTES.withdrawApi, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ password, agreed: true }),
    });
    const parsed = responseSchema.safeParse(await response.json());
    if (parsed.success && parsed.data.ok) return '';
    return parsed.data?.message ?? WITHDRAW_FAILED;
  } catch (error) {
    console.error('[requestWithdraw]', error);
    return WITHDRAW_FAILED;
  }
}

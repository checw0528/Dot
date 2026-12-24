'use client';

import { startTransition, useActionState, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { RotateCcwKey, X } from 'lucide-react';
import { z } from 'zod';

import { FieldError } from '@/components/auth/FieldError';
import { PasswordField } from '@/components/auth/PasswordField';
import { runAction } from '@/components/auth/run-action';
import { ROUTES } from '@/lib/routes';

import { changePassword } from './actions';
import { Modal } from './Modal';
import { ResetMailButton } from './ResetMailButton';
import { passwordChangeSchema } from './schemas';

import type { ChangeEvent, SubmitEvent } from 'react';
import type { ActionResult } from '@/components/auth/types';
import type { PasswordFieldErrors } from './types';

type PasswordChangeModalProps = {
  email: string;
};

const ACCOUNT_HREF = `${ROUTES.profile}?tab=account`;

export function PasswordChangeModal({ email }: PasswordChangeModalProps) {
  const [fieldErrors, setFieldErrors] = useState<PasswordFieldErrors>({});
  const [result, submitAction, isPending] = useActionState(submitPassword, null);
  const router = useRouter();

  async function submitPassword(prev: ActionResult | null, formData: FormData) {
    const nextResult = await runAction(() => changePassword(prev, formData));
    if (nextResult.ok) router.push(`${ACCOUNT_HREF}&changed=password`, { scroll: false });
    else setFieldErrors(nextResult.fieldErrors ?? {});
    return nextResult;
  }

  const handleSubmit = (event: SubmitEvent<HTMLFormElement>) => {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const parsed = passwordChangeSchema.safeParse(Object.fromEntries(formData));
    setFieldErrors(parsed.success ? {} : z.flattenError(parsed.error).fieldErrors);
    if (parsed.success) startTransition(() => submitAction(formData));
  };

  const handleChange = (event: ChangeEvent<HTMLFormElement>) => {
    const { name } = event.target;
    setFieldErrors((prev) => ({ ...prev, [name]: undefined }));
  };

  return (
    <Modal
      label="비밀번호 변경"
      closeHref={ACCOUNT_HREF}
      isLocked={isPending}
      className="max-w-148 rounded-(--radius-md)"
    >
      <form
        method="post"
        noValidate
        onSubmit={handleSubmit}
        onChange={handleChange}
        className="flex min-h-147 flex-col gap-(--space-md) p-(--space-md) text-(length:--fs-body-sub)"
      >
        <header className="flex items-start justify-between border-b border-(--border-default) pb-(--space-xs)">
          <div className="flex gap-(--space-sm) pl-(--space-xs)">
            <RotateCcwKey className="mt-1 size-6" />
            <div className="flex flex-col gap-0.5">
              <h2 className="text-(length:--fs-h4) leading-6.5 font-bold">비밀번호 변경</h2>
              <p className="text-(length:--fs-caption) leading-4 font-medium text-(--text-sub)">
                {email}
              </p>
            </div>
          </div>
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

        <PasswordField
          id="currentPassword"
          label="현재 비밀번호"
          placeholder="현재 비밀번호를 입력해 주세요"
          autoComplete="current-password"
          errorMessage={fieldErrors.currentPassword?.[0]}
        />
        <PasswordField
          id="newPassword"
          label="새 비밀번호"
          placeholder="영문, 숫자 포함 8자 이상"
          errorMessage={fieldErrors.newPassword?.[0]}
        />
        <PasswordField
          id="newPasswordConfirm"
          label="새 비밀번호 확인"
          placeholder="새 비밀번호를 한 번 더 입력해 주세요"
          errorMessage={fieldErrors.newPasswordConfirm?.[0]}
        />

        <div className="flex min-h-10 flex-wrap items-center justify-between gap-1 rounded-(--radius-sm) bg-(--bg-sub) p-(--space-xs) text-(length:--fs-caption) leading-4 font-medium">
          <p className="text-(--text-sub)">현재 비밀번호가 기억나지 않나요?</p>
          <ResetMailButton email={email} />
        </div>

        <footer className="flex items-center justify-end gap-(--space-xs) border-t border-(--border-default) pt-(--space-xs) leading-5 font-bold">
          {!isPending && result?.ok === false && !result.fieldErrors && (
            <FieldError id="password-change-error" message={result.message} />
          )}
          <Link
            href={ACCOUNT_HREF}
            scroll={false}
            aria-disabled={isPending}
            className="flex h-10.5 items-center rounded-(--radius-sm) border border-(--border-default) px-(--space-sm) aria-disabled:pointer-events-none aria-disabled:opacity-60"
          >
            취소
          </Link>
          <button
            type="submit"
            disabled={isPending}
            className="h-10.5 cursor-pointer rounded-(--radius-sm) bg-(--bg-strong) px-(--space-sm) text-(--text-inverse) disabled:cursor-default disabled:opacity-60"
          >
            {isPending ? '변경하는 중이에요' : '비밀번호 변경하기'}
          </button>
        </footer>
      </form>
    </Modal>
  );
}

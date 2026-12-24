'use client';

import { startTransition, useActionState, useState } from 'react';
import { clsx } from 'clsx';
import { Gavel, Info, X } from 'lucide-react';
import { z } from 'zod';

import { FieldError } from '@/components/auth/FieldError';
import { runAction } from '@/components/auth/run-action';
import { Modal } from '@/components/mypage/Modal';

import { MAX_REASON_LENGTH, suspensionSchema } from './schemas';
import { getReleaseDate, SUSPENSION_DURATIONS, SUSPENSION_LABELS } from './suspension';
import { suspendUser } from './user-actions';

import type { SubmitEvent } from 'react';
import type { ActionResult } from '@/components/auth/types';
import type { SuspensionDuration } from './suspension';
import type { AdminUser } from './types';

type SuspendModalProps = {
  user: AdminUser;
  today: string;
  onDone: () => void;
  onClose: () => void;
};

export function SuspendModal({ user, today, onDone, onClose }: SuspendModalProps) {
  const [duration, setDuration] = useState<SuspensionDuration>('7d');
  const [reasonError, setReasonError] = useState('');
  const [result, submitAction, isPending] = useActionState(submitSuspension, null);

  async function submitSuspension(prev: ActionResult | null, formData: FormData) {
    const nextResult = await runAction(() => suspendUser(prev, formData));
    if (nextResult.ok) onDone();
    else setReasonError(nextResult.fieldErrors?.reason?.[0] ?? '');
    return nextResult;
  }

  const handleSubmit = (event: SubmitEvent<HTMLFormElement>) => {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    formData.set('userId', user.id);
    const parsed = suspensionSchema.safeParse(Object.fromEntries(formData));
    if (!parsed.success) {
      setReasonError(z.flattenError(parsed.error).fieldErrors.reason?.[0] ?? '');
      return;
    }
    startTransition(() => submitAction(formData));
  };

  return (
    <Modal
      label="이용 정지 설정"
      onClose={onClose}
      isLocked={isPending}
      className="max-w-140 rounded-2xl"
    >
      <form
        noValidate
        onSubmit={handleSubmit}
        className="flex flex-col gap-5 p-(--space-md) text-left text-(length:--fs-body-sub) font-normal whitespace-normal"
      >
        <header className="flex items-start justify-between">
          <div className="flex items-center gap-3.5">
            <span className="flex size-11 shrink-0 items-center justify-center rounded-(--radius-md) bg-(--bg-charcoal) text-(--text-inverse)">
              <Gavel className="size-5" />
            </span>
            <div className="flex flex-col gap-0.5">
              <h2 className="text-(length:--fs-h3) leading-7 font-medium">이용 정지 설정</h2>
              <p className="leading-5.5 text-(--text-sub)">
                대상 회원: <strong className="text-(--text-default)">{user.name}</strong> (
                {user.email})
              </p>
            </div>
          </div>
          <button
            type="button"
            aria-label="닫기"
            onClick={onClose}
            className="flex size-9 shrink-0 cursor-pointer items-center justify-center rounded-lg border border-(--text-default)"
          >
            <X className="size-4" />
          </button>
        </header>

        <fieldset>
          <legend className="sr-only">정지 기간 선택 (필수)</legend>
          <div className="mb-2.5 flex flex-wrap items-center justify-between leading-8 font-medium">
            <p aria-hidden>정지 기간 선택 (필수)</p>
            <p className="text-(length:--fs-caption) text-(--point-functional)">
              해제 예정: {getReleaseDate(today, duration)}
            </p>
          </div>
          <div className="grid grid-cols-3 gap-1.5">
            {SUSPENSION_DURATIONS.map((option) => (
              <label
                key={option}
                className={clsx(
                  'flex h-11 cursor-pointer items-center justify-center rounded-lg border leading-5.5 font-medium has-focus-visible:outline-2 has-focus-visible:outline-(--point-purple)',
                  option === 'permanent'
                    ? 'border-(--point-error) bg-(--point-error-bg) text-(--point-error) has-checked:bg-(--point-error) has-checked:text-(--text-inverse)'
                    : 'border-(--border-default) has-checked:border-(--bg-charcoal) has-checked:bg-(--bg-strong) has-checked:text-(--text-inverse)',
                )}
              >
                <input
                  type="radio"
                  name="duration"
                  value={option}
                  checked={option === duration}
                  onChange={() => setDuration(option)}
                  className="sr-only"
                />
                {SUSPENSION_LABELS[option]}
              </label>
            ))}
          </div>
        </fieldset>

        <label className="flex flex-col gap-(--space-xs)">
          <span className="leading-8 font-medium">정지 사유 입력 (필수)</span>
          <textarea
            name="reason"
            maxLength={MAX_REASON_LENGTH}
            onChange={() => setReasonError('')}
            aria-invalid={reasonError ? true : undefined}
            aria-describedby={reasonError ? 'reason-error' : undefined}
            placeholder="반복적인 광고성 게시글 등록으로 인해 이용 정지 처리돼요."
            className="h-27.5 resize-none border border-(--border-default) px-3.5 py-3 leading-5.5 outline-none placeholder:text-(--text-muted) focus:border-(--point-purple) aria-invalid:bg-(--point-error-bg)"
          />
          <FieldError id="reason-error" message={reasonError} />
        </label>

        <p className="flex gap-2.5 bg-(--bg-charcoal) p-3.5 text-(length:--fs-caption) leading-4 font-medium text-(--text-inverse)">
          <Info className="size-4 shrink-0" />
          정지 기간 동안 해당 회원은 로그인 및 회원 서비스 이용이 제한되며(로그인 중 정지 시 즉시
          로그아웃), 로그인 시 정지 사유·정지 기간·해제 예정일이 안내돼요. 이미 작성한 공개
          글·댓글은 그대로 노출돼요.
        </p>

        {!isPending && result?.ok === false && !result.fieldErrors && (
          <FieldError id="suspend-error" message={result.message} />
        )}

        <footer className="flex justify-end gap-2.5 leading-4.5 font-bold">
          <button
            type="button"
            onClick={onClose}
            disabled={isPending}
            className="h-10 cursor-pointer rounded-lg border border-(--border-default) px-(--space-sm)"
          >
            취소
          </button>
          <button
            type="submit"
            disabled={isPending}
            className="h-10 cursor-pointer rounded-lg bg-(--point-error) px-5 text-(--text-inverse) disabled:cursor-default disabled:opacity-60"
          >
            {isPending ? '적용하는 중이에요' : '이용 정지 적용'}
          </button>
        </footer>
      </form>
    </Modal>
  );
}

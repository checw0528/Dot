'use client';

import { useState, useTransition } from 'react';

import { FieldError } from '@/components/auth/FieldError';

import { useAdminToast } from './AdminToastProvider';
import { addSetting } from './category-actions';
import { MAX_SETTING_NAME_LENGTH, MAX_SLUG_LENGTH, newSettingSchema } from './schemas';

import type { KeyboardEvent, SubmitEvent } from 'react';
import type { SettingTarget } from './types';

type NewSettingFormProps = {
  target: SettingTarget;
  existingNames: string[];
  onClose: () => void;
};

const INPUT_CLASS =
  'h-7.5 min-w-0 flex-1 rounded-lg border border-(--border-default) bg-(--bg-default) px-3 font-normal outline-none placeholder:text-(--text-sub) focus:border-(--point-purple)';

export function NewSettingForm({ target, existingNames, onClose }: NewSettingFormProps) {
  const [errorMessage, setErrorMessage] = useState('');
  const [isPending, startAdding] = useTransition();
  const showToast = useAdminToast();
  const errorId = `new-${target}-error`;

  const handleSubmit = (event: SubmitEvent<HTMLFormElement>) => {
    event.preventDefault();
    const parsed = newSettingSchema.safeParse(
      Object.fromEntries(new FormData(event.currentTarget)),
    );
    if (!parsed.success) {
      setErrorMessage(parsed.error.issues[0].message);
      return;
    }
    const { name } = parsed.data;
    if (existingNames.some((existing) => existing.toLowerCase() === name.toLowerCase())) {
      setErrorMessage('이미 있는 이름이에요.');
      return;
    }
    startAdding(async () => {
      const result = await addSetting(target, parsed.data);
      if (result.ok) {
        onClose();
        showToast(`${name} 항목을 추가했어요.`);
      } else {
        setErrorMessage(result.message);
      }
    });
  };

  const handleKeyDown = (event: KeyboardEvent) => {
    if (event.key === 'Escape') onClose();
  };

  return (
    <form
      noValidate
      onSubmit={handleSubmit}
      onKeyDown={handleKeyDown}
      onChange={() => setErrorMessage('')}
      className="rounded-lg border border-(--border-default) bg-(--bg-sub) p-3 text-(length:--fs-caption) leading-4 font-medium"
    >
      <div className="flex flex-wrap gap-(--space-xs)">
        <input
          type="text"
          name="name"
          autoFocus
          maxLength={MAX_SETTING_NAME_LENGTH}
          aria-label="새 항목 이름"
          aria-describedby={errorMessage ? errorId : undefined}
          placeholder="이름 (예: 사진)"
          className={INPUT_CLASS}
        />
        <input
          type="text"
          name="slug"
          maxLength={MAX_SLUG_LENGTH}
          aria-label="주소에 쓸 영어 이름"
          aria-describedby={errorMessage ? errorId : undefined}
          placeholder="주소용 영어 (예: photo)"
          className={INPUT_CLASS}
        />
        <button
          type="submit"
          disabled={isPending}
          className="h-7.5 cursor-pointer rounded-lg bg-(--bg-strong) px-3 text-(--text-inverse) disabled:cursor-default disabled:opacity-60"
        >
          {isPending ? '추가 중' : '추가'}
        </button>
      </div>
      <FieldError id={errorId} message={errorMessage} />
      <p className="mt-(--space-xs) text-(--text-muted)">
        영어 이름은 페이지 주소에 쓰이고, 추가한 뒤에는 바꿀 수 없어요.
      </p>
    </form>
  );
}

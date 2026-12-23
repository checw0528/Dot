'use client';

import { useLayoutEffect, useRef } from 'react';

import { cn } from '@/lib/utils';

type ConfirmDialogProps = {
  title: string;
  description: string;
  confirmLabel: string;
  isPending?: boolean;
  isDanger?: boolean;
  onConfirm: () => void;
  onClose: () => void;
};

// 열고 싶을 때만 렌더링합니다. ESC로도 닫힙니다.
export function ConfirmDialog({
  title,
  description,
  confirmLabel,
  isPending = false,
  isDanger = true,
  onConfirm,
  onClose,
}: ConfirmDialogProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);

  useLayoutEffect(() => {
    const dialog = dialogRef.current;
    dialog?.showModal();
    return () => dialog?.close();
  }, []);

  return (
    <dialog
      ref={dialogRef}
      aria-label={title}
      onCancel={(event) => {
        event.preventDefault();
        if (!isPending) onClose();
      }}
      className="m-auto w-full max-w-100 rounded-(--radius-md) bg-(--bg-default) p-(--space-md) text-(--text-default) backdrop:bg-black/40"
    >
      <h2 className="type-subheading">{title}</h2>
      <p className="mt-(--space-xs) text-sm text-(--text-sub)">{description}</p>
      <div className="mt-(--space-md) flex justify-end gap-(--space-xs) text-sm">
        <button
          type="button"
          disabled={isPending}
          onClick={onClose}
          className="cursor-pointer rounded-(--radius-sm) border border-(--border-default) px-(--space-sm) py-(--space-xs)"
        >
          취소
        </button>
        <button
          type="button"
          disabled={isPending}
          onClick={onConfirm}
          className={cn(
            'cursor-pointer rounded-(--radius-sm) bg-(--button-primary) px-(--space-sm) py-(--space-xs) text-(--text-inverse) disabled:opacity-60',
            isDanger && 'bg-(--point-error)',
          )}
        >
          {isPending ? '처리 중...' : confirmLabel}
        </button>
      </div>
    </dialog>
  );
}

'use client';

import { useEffect, useRef } from 'react';
import { useRouter } from 'next/navigation';
import { clsx } from 'clsx';

import type { ReactNode, SyntheticEvent } from 'react';

type ModalProps = {
  label: string;
  closeHref?: string; // 주소로 여는 모달: 닫을 때 이동할 주소
  onClose?: () => void; // 버튼으로 여는 모달: 닫을 때 실행할 함수
  className?: string;
  children: ReactNode;
};

// TODO: components/common/Modal이 만들어지면 그걸로 바꾼다
export function Modal({ label, closeHref, onClose, className, children }: ModalProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const router = useRouter();

  useEffect(() => {
    const dialog = dialogRef.current;
    dialog?.showModal();
    dialog?.focus();
    return () => dialog?.close();
  }, []);

  // Esc 키로 닫기
  const handleCancel = (event: SyntheticEvent) => {
    event.preventDefault();
    if (closeHref) router.push(closeHref, { scroll: false });
    onClose?.();
  };

  return (
    <dialog
      ref={dialogRef}
      tabIndex={-1}
      aria-label={label}
      onCancel={handleCancel}
      className={clsx(
        'm-auto w-full overflow-y-auto overscroll-contain border border-(--border-default) bg-(--bg-default) text-(--text-default) shadow-2xl outline-none backdrop:bg-(--bg-strong)/40',
        className,
      )}
    >
      {children}
    </dialog>
  );
}

'use client';

import { useEffect, useRef } from 'react';
import { useRouter } from 'next/navigation';
import { clsx } from 'clsx';

import type { ReactNode, SyntheticEvent } from 'react';

type ModalProps = {
  label: string;
  closeHref?: string; // 주소로 여는 모달: 닫을 때 이동할 주소
  onClose?: () => void; // 버튼으로 여는 모달: 닫을 때 실행할 함수
  isLocked?: boolean; // 처리 중이라 닫으면 안 될 때
  className?: string;
  children: ReactNode;
};

// TODO: components/common/Modal이 만들어지면 그걸로 바꾼다
export function Modal({
  label,
  closeHref,
  onClose,
  isLocked = false,
  className,
  children,
}: ModalProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const router = useRouter();

  useEffect(() => {
    const dialog = dialogRef.current;
    dialog?.showModal();
    dialog?.focus();
    return () => dialog?.close();
  }, []);

  // 브라우저는 Esc를 두 번 누르면 강제로 닫기 때문에, 잠겨 있을 때는 키 입력부터 막는다
  useEffect(() => {
    if (!isLocked) return;
    const blockEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') event.preventDefault();
    };
    window.addEventListener('keydown', blockEscape, true);
    return () => window.removeEventListener('keydown', blockEscape, true);
  }, [isLocked]);

  // Esc 키로 닫기
  const handleCancel = (event: SyntheticEvent) => {
    event.preventDefault();
    if (isLocked) return;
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

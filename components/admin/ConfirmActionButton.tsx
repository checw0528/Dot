'use client';

import { useState, useTransition } from 'react';

import { useAdminToast } from './AdminToastProvider';
import { ConfirmModal } from './ConfirmModal';

import type { ReactNode } from 'react';
import type { ActionResult } from '@/components/auth/types';
import type { ConfirmText } from './ConfirmModal';

type ConfirmActionButtonProps = {
  text: ConfirmText;
  doneMessage: string;
  isDanger?: boolean;
  action: () => Promise<ActionResult>;
  className: string;
  children: ReactNode;
};

// 누르면 한 번 더 확인하고 실행하는 버튼. 정지 해제, 공개 전환, 삭제에 같이 쓴다
export function ConfirmActionButton({
  text,
  doneMessage,
  isDanger,
  action,
  className,
  children,
}: ConfirmActionButtonProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');
  const [isPending, startTransition] = useTransition();
  const showToast = useAdminToast();

  const handleOpen = () => {
    setErrorMessage('');
    setIsOpen(true);
  };

  const handleConfirm = () => {
    setErrorMessage('');
    startTransition(async () => {
      try {
        const result = await action();
        if (result.ok) {
          setIsOpen(false);
          showToast(doneMessage);
        } else {
          setErrorMessage(result.message);
        }
      } catch (error) {
        console.error('[ConfirmActionButton]', error);
        setErrorMessage('처리하지 못했어요. 인터넷 연결을 확인해 주세요.');
      }
    });
  };

  return (
    <>
      <button type="button" onClick={handleOpen} className={className}>
        {children}
      </button>
      {isOpen && (
        <ConfirmModal
          text={text}
          isDanger={isDanger}
          isPending={isPending}
          errorMessage={errorMessage}
          onConfirm={handleConfirm}
          onClose={() => setIsOpen(false)}
        />
      )}
    </>
  );
}

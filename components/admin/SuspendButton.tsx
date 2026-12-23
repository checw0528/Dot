'use client';

import { useState } from 'react';

import { useAdminToast } from './AdminToastProvider';
import { SuspendModal } from './SuspendModal';

import type { AdminUser } from './types';

type SuspendButtonProps = {
  user: AdminUser;
  today: string;
  className: string;
};

export function SuspendButton({ user, today, className }: SuspendButtonProps) {
  const [isOpen, setIsOpen] = useState(false);
  const showToast = useAdminToast();

  const handleDone = () => {
    setIsOpen(false);
    showToast(`${user.name} 님을 이용 정지했어요.`);
  };

  return (
    <>
      <button type="button" onClick={() => setIsOpen(true)} className={className}>
        이용 정지
      </button>
      {isOpen && (
        <SuspendModal
          user={user}
          today={today}
          onDone={handleDone}
          onClose={() => setIsOpen(false)}
        />
      )}
    </>
  );
}

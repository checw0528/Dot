'use client';

import { useState, useTransition } from 'react';
import { clsx } from 'clsx';

import { runAction } from '@/components/auth/run-action';

import { useAdminToast } from './AdminToastProvider';
import { ConfirmModal } from './ConfirmModal';
import { changeUserRole } from './user-actions';

import type { ChangeEvent } from 'react';
import type { AdminUser, UserRole } from './types';

type RoleSelectProps = {
  user: AdminUser;
};

const ROLE_LABELS: Record<UserRole, string> = { user: '회원', admin: '관리자' };

export function RoleSelect({ user }: RoleSelectProps) {
  const [nextRole, setNextRole] = useState<UserRole | null>(null);
  const [errorMessage, setErrorMessage] = useState('');
  const [isPending, startTransition] = useTransition();
  const showToast = useAdminToast();

  const handleChange = (event: ChangeEvent<HTMLSelectElement>) => {
    setErrorMessage('');
    setNextRole(event.target.value === 'admin' ? 'admin' : 'user');
  };

  const handleConfirm = () => {
    if (!nextRole) return;
    setErrorMessage('');
    startTransition(async () => {
      const result = await runAction(() => changeUserRole(user.id, nextRole));
      if (result.ok) {
        setNextRole(null);
        showToast(`${user.name} 님의 권한을 바꿨어요.`);
      } else {
        setErrorMessage(result.message);
      }
    });
  };

  // 본인과 탈퇴한 회원의 권한은 바꿀 수 없으므로 글자로만 보여준다
  if (user.isMe || user.status === 'withdrawn') {
    return (
      <span
        className={clsx(
          'inline-flex h-7.5 items-center rounded-lg px-2.5',
          user.isMe ? 'bg-(--bg-strong) text-(--text-inverse)' : 'text-(--text-muted)',
        )}
      >
        {ROLE_LABELS[user.role]}
      </span>
    );
  }

  return (
    <>
      <select
        aria-label={`${user.name} 권한`}
        value={user.role}
        onChange={handleChange}
        className="h-7.5 cursor-pointer rounded-lg border border-(--border-default) px-2 text-(--text-default)"
      >
        <option value="user">{ROLE_LABELS.user}</option>
        <option value="admin">{ROLE_LABELS.admin}</option>
      </select>
      {nextRole && (
        <ConfirmModal
          text={{
            title: '권한을 바꿀까요?',
            body: `${user.name} 님의 권한을 '${ROLE_LABELS[nextRole]}'(으)로 바꿔요.${nextRole === 'admin' ? ' 관리자는 모든 회원과 글을 관리할 수 있어요.' : ''}`,
            confirmLabel: '권한 변경',
          }}
          isPending={isPending}
          errorMessage={errorMessage}
          onConfirm={handleConfirm}
          onClose={() => setNextRole(null)}
        />
      )}
    </>
  );
}

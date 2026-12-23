import { clsx } from 'clsx';

import { SUSPENSION_LABELS } from './suspension';

import type { AdminUser } from './types';

type UserStatusBadgeProps = {
  user: AdminUser;
};

export function UserStatusBadge({ user }: UserStatusBadgeProps) {
  const { status, suspendedDuration } = user;
  let label = '정상';
  if (status === 'withdrawn') label = '탈퇴';
  if (status === 'suspended') {
    label = suspendedDuration ? `이용 정지 (${SUSPENSION_LABELS[suspendedDuration]})` : '이용 정지';
  }

  return (
    <span
      className={clsx(
        'inline-block rounded-(--radius-pill) px-2.5 py-1',
        status === 'active' && 'text-(--text-link)',
        status === 'suspended' && 'text-(--point-error)',
        status === 'withdrawn' && 'bg-(--bg-sub)',
      )}
    >
      {label}
    </span>
  );
}

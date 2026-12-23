import Link from 'next/link';
import { clsx } from 'clsx';

import { ROUTES } from './admin-routes';
import { ReleaseButton } from './ReleaseButton';
import { RoleSelect } from './RoleSelect';
import { SuspendButton } from './SuspendButton';
import { UserStatusBadge } from './UserStatusBadge';

import type { AdminUser } from './types';

type UserRowProps = {
  user: AdminUser;
  today: string;
};

const BUTTON_CLASS = 'flex h-6.5 cursor-pointer items-center rounded-lg border px-2.5';

export function UserRow({ user, today }: UserRowProps) {
  const isWithdrawn = user.status === 'withdrawn';

  return (
    <tr>
      <td>
        <p
          className={clsx(
            'text-(length:--fs-body-sub) leading-5 font-bold',
            isWithdrawn ? 'text-(--text-muted)' : 'text-(--text-default)',
          )}
        >
          {user.name}
          {user.isMe && ' (본인)'}
        </p>
        <p className={clsx(isWithdrawn && 'text-(--text-muted)')}>{user.email}</p>
      </td>
      <td>
        <RoleSelect user={user} />
      </td>
      <td>
        <UserStatusBadge user={user} />
      </td>
      <td>{user.joinedAt}</td>
      <td>
        <div className="flex items-center justify-end gap-(--space-xs)">
          {isWithdrawn ? (
            <p>공개 글·댓글만 유지</p>
          ) : (
            <Link
              href={ROUTES.adminUser(user.id)}
              className={clsx(BUTTON_CLASS, 'border-(--border-default) text-(--text-default)')}
            >
              프로필·성장 기록
            </Link>
          )}
          {user.status === 'suspended' && (
            <ReleaseButton
              user={user}
              className={clsx(BUTTON_CLASS, 'border-(--text-link) text-(--text-link)')}
            />
          )}
          {user.status === 'active' && !user.isMe && (
            <SuspendButton
              user={user}
              today={today}
              className={clsx(BUTTON_CLASS, 'border-(--point-error) text-(--point-error)')}
            />
          )}
        </div>
      </td>
    </tr>
  );
}

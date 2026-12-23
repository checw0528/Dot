import Link from 'next/link';
import { clsx } from 'clsx';

import { ROUTES } from './admin-routes';

import type { AdminUser } from './types';

type UserRowProps = {
  user: AdminUser;
  onSuspend: (user: AdminUser) => void;
};

const BUTTON_CLASS = 'flex h-6.5 cursor-pointer items-center rounded-lg border px-2.5';

export function UserRow({ user, onSuspend }: UserRowProps) {
  const isWithdrawn = user.status === '탈퇴';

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
        <select
          aria-label={`${user.name} 권한`}
          defaultValue={user.role}
          disabled={user.isMe || isWithdrawn}
          className={clsx(
            'h-7.5 rounded-lg border border-(--border-default) px-2 disabled:appearance-none disabled:px-2.5 disabled:opacity-70',
            user.isMe && 'bg-(--bg-strong) text-(--text-inverse)',
            isWithdrawn && 'bg-(--bg-sub) text-(--text-muted)',
            !user.isMe && !isWithdrawn && 'cursor-pointer text-(--text-default)',
          )}
        >
          <option>회원</option>
          <option>관리자</option>
        </select>
      </td>
      <td>
        <span
          className={clsx(
            'inline-block rounded-(--radius-pill) px-2.5 py-1',
            user.status === '정상' && 'text-(--text-link)',
            user.status === '정지' && 'text-(--point-error)',
            isWithdrawn && 'bg-(--bg-sub)',
          )}
        >
          {user.status === '정지' ? `이용 정지 (${user.suspensionPeriod})` : user.status}
        </span>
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
          {user.status === '정지' && (
            <button
              type="button"
              className={clsx(BUTTON_CLASS, 'border-(--text-link) text-(--text-link)')}
            >
              정지 해제
            </button>
          )}
          {user.status === '정상' && !user.isMe && (
            <button
              type="button"
              onClick={() => onSuspend(user)}
              className={clsx(BUTTON_CLASS, 'border-(--point-error) text-(--point-error)')}
            >
              이용 정지
            </button>
          )}
        </div>
      </td>
    </tr>
  );
}

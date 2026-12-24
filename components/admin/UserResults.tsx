import { ROUTES } from '@/lib/routes';

import { AdminTable } from './AdminTable';
import { ReleaseButton } from './ReleaseButton';
import { ResultLink } from './ResultLink';
import { ResultSection } from './ResultSection';
import { SuspendButton } from './SuspendButton';
import { UserStatusBadge } from './UserStatusBadge';

import type { FoundUser } from './types';

type UserResultsProps = {
  users: FoundUser[];
  totalCount: number;
  today: string;
};

const COLUMNS = [
  { label: '닉네임 · 이메일', className: 'w-1/3' },
  { label: '가입일', className: 'w-1/6' },
  { label: '게시글', className: 'w-1/6' },
  { label: '상태', className: 'w-1/6' },
  { label: '관리', className: 'w-1/6 text-right' },
];

export function UserResults({ users, totalCount, today }: UserResultsProps) {
  return (
    <ResultSection title="회원 검색 결과" count={totalCount}>
      <AdminTable label="회원 검색 결과" columns={COLUMNS}>
        {users.map((user) => (
          <tr key={user.id}>
            <td>
              <p className="text-(length:--fs-body-sub) leading-4.5 font-bold text-(--text-default)">
                {/* 탈퇴한 회원은 상세 화면이 없다 */}
                {user.status === 'withdrawn' ? (
                  user.name
                ) : (
                  <ResultLink href={ROUTES.adminUser(user.id)}>{user.name}</ResultLink>
                )}
              </p>
              <p>{user.email}</p>
            </td>
            <td>{user.joinedAt}</td>
            <td>{user.postCount}건</td>
            <td>
              <UserStatusBadge user={user} />
            </td>
            <td className="text-right">
              {user.status === 'suspended' && (
                <ReleaseButton
                  user={user}
                  className="h-6 cursor-pointer rounded-lg bg-(--bg-strong) px-2.5 text-(--text-inverse)"
                />
              )}
              {user.status === 'active' && !user.isMe && (
                <SuspendButton
                  user={user}
                  today={today}
                  className="h-6 cursor-pointer rounded-lg bg-(--point-error-bg) px-2.5 text-(--point-error)"
                />
              )}
            </td>
          </tr>
        ))}
      </AdminTable>
    </ResultSection>
  );
}

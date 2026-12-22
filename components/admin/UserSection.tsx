'use client';

import { useState } from 'react';

import { AdminSection } from './AdminSection';
import { AdminTable } from './AdminTable';
import { SuspendModal } from './SuspendModal';
import { UserRow } from './UserRow';

import type { AdminUser } from './types';

type UserSectionProps = {
  users: AdminUser[];
};

const COLUMNS = [
  { label: '회원 정보' },
  { label: '권한' },
  { label: '이용 상태' },
  { label: '가입일' },
  { label: '관리 작업', className: 'text-right' },
];

export function UserSection({ users }: UserSectionProps) {
  const [suspendingUser, setSuspendingUser] = useState<AdminUser | null>(null);
  const suspendedCount = users.filter((user) => user.status === '정지').length;

  return (
    <AdminSection
      id="users"
      title="회원 관리"
      description="권한 변경, 이용 정지(1일·3일·7일·1개월·1년·영구) 및 정지 해제, 프로필·성장 기록 관리를 수행해요."
      summary={`전체 ${users.length}명 · 정지 ${suspendedCount}명`}
    >
      <AdminTable label="회원 목록" columns={COLUMNS} isInset>
        {users.map((user) => (
          <UserRow key={user.id} user={user} onSuspend={setSuspendingUser} />
        ))}
      </AdminTable>
      {suspendingUser && (
        <SuspendModal user={suspendingUser} onClose={() => setSuspendingUser(null)} />
      )}
    </AdminSection>
  );
}

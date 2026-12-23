import { AdminLoadError } from './AdminLoadError';
import { AdminPagination } from './AdminPagination';
import { AdminSection } from './AdminSection';
import { AdminTable } from './AdminTable';
import { ADMIN_PAGE_SIZE } from './queries';
import { UserRow } from './UserRow';

import type { AdminUser, PagedList } from './types';

type UserSectionProps = {
  users: PagedList<AdminUser> | null;
  suspendedCount?: number;
  page: number;
  today: string;
  getHref: (page: number) => string;
};

const COLUMNS = [
  { label: '회원 정보' },
  { label: '권한' },
  { label: '이용 상태' },
  { label: '가입일' },
  { label: '관리 작업', className: 'text-right' },
];

export function UserSection({ users, suspendedCount, page, today, getHref }: UserSectionProps) {
  return (
    <AdminSection
      id="users"
      title="회원 관리"
      description="권한 변경, 이용 정지(1일·3일·7일·1개월·1년·영구) 및 정지 해제, 프로필·성장 기록 관리를 수행해요."
      summary={users ? `전체 ${users.totalCount}명 · 정지 ${suspendedCount ?? '-'}명` : ''}
    >
      {users ? (
        <>
          <AdminTable label="회원 목록" columns={COLUMNS} isInset>
            {users.items.map((user) => (
              <UserRow key={user.id} user={user} today={today} />
            ))}
          </AdminTable>
          <AdminPagination
            label="회원 목록 페이지"
            page={page}
            pageCount={Math.ceil(users.totalCount / ADMIN_PAGE_SIZE)}
            getHref={getHref}
          />
        </>
      ) : (
        <AdminLoadError label="회원 목록" />
      )}
    </AdminSection>
  );
}

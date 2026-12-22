import { AdminTable } from './AdminTable';
import { ResultSection } from './ResultSection';

import type { FoundUser } from './types';

type UserResultsProps = {
  users: FoundUser[];
};

const COLUMNS = [
  { label: '닉네임 · 이메일', className: 'w-1/3' },
  { label: '가입일', className: 'w-1/6' },
  { label: '게시글', className: 'w-1/6' },
  { label: '상태', className: 'w-1/6' },
  { label: '관리', className: 'w-1/6 text-right' },
];

export function UserResults({ users }: UserResultsProps) {
  return (
    <ResultSection title="회원 검색 결과" count={users.length}>
      <AdminTable label="회원 검색 결과" columns={COLUMNS}>
        {users.map((user) => (
          <tr key={user.id}>
            <td>
              <p className="text-(length:--fs-body-sub) leading-4.5 font-bold text-(--text-default)">
                {user.name}
              </p>
              <p>{user.email}</p>
            </td>
            <td>{user.joinedAt}</td>
            <td>{user.postCount}건</td>
            <td className="text-(--point-error)">정지됨</td>
            <td className="text-right">
              <button
                type="button"
                className="h-6 cursor-pointer rounded-lg bg-(--bg-strong) px-2.5 text-(--text-inverse)"
              >
                정지 해제
              </button>
            </td>
          </tr>
        ))}
      </AdminTable>
    </ResultSection>
  );
}

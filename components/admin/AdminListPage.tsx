import { Suspense } from 'react';

import { AdminLoading } from './AdminLoading';
import { AdminPageHeader } from './AdminPageHeader';

import type { ReactNode } from 'react';

type AdminListPageProps = {
  currentHref: string;
  children: ReactNode;
};

// 회원·게시글·댓글 관리 화면의 공통 틀. 목록을 불러오는 동안에도 메뉴는 그대로 보여준다
export function AdminListPage({ currentHref, children }: AdminListPageProps) {
  return (
    <main className="mx-auto flex w-full max-w-298.5 flex-col gap-8 px-(--page-padding-x) py-8">
      <AdminPageHeader currentHref={currentHref} />
      <Suspense fallback={<AdminLoading />}>{children}</Suspense>
    </main>
  );
}

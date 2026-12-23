import type { Metadata } from 'next';
import Link from 'next/link';
import { Suspense } from 'react';

import { AdminPageHeader } from '@/components/admin/AdminPageHeader';
import { Forbidden } from '@/components/common/Forbidden';
import { ROUTES } from '@/lib/routes';
import { createClient } from '@/lib/supabase/server';

export const metadata: Metadata = {
  title: '댓글 관리',
  description: '관리자 댓글 관리',
};

async function AdminCommentsContent() {
  const supabase = await createClient();
  const { data: isAdmin, error } = await supabase.rpc('is_admin');

  if (error) {
    console.error('[AdminCommentsPage] is_admin failed', error);
  }
  if (isAdmin !== true) {
    return <Forbidden />;
  }

  return (
    <main className="mx-auto flex w-full max-w-298.5 flex-1 flex-col gap-8 px-(--page-padding-x) py-8">
      <AdminPageHeader description="전체 댓글과 답글을 조회하고 관리합니다." />
      <section className="flex min-h-48 flex-col items-center justify-center gap-(--space-xs) rounded-(--radius-md) border border-(--border-default) p-(--space-md) text-center">
        <p className="type-subheading">댓글 관리</p>
        <p className="type-body text-(--text-sub)">
          관리자 대시보드의 댓글 관리 섹션 또는 통합 검색에서 댓글을 조회·관리할 수 있어요.
        </p>
        <div className="mt-(--space-xs) flex items-center gap-(--space-xs)">
          <Link
            href={`${ROUTES.admin}#comments`}
            className="rounded-(--radius-sm) bg-(--button-primary) px-(--space-md) py-(--space-xs) text-(length:--fs-body-sub) text-(--text-inverse)"
          >
            대시보드 댓글 관리로 이동
          </Link>
          <Link
            href={ROUTES.adminSearch}
            className="rounded-(--radius-sm) border border-(--border-default) px-(--space-md) py-(--space-xs) text-(length:--fs-body-sub) text-(--text-default)"
          >
            관리자 통합 검색
          </Link>
        </div>
      </section>
    </main>
  );
}

export default function AdminCommentsPage() {
  return (
    <Suspense fallback={<div className="mx-auto min-h-80 w-full max-w-298.5 p-8" />}>
      <AdminCommentsContent />
    </Suspense>
  );
}

import Link from 'next/link';
import { clsx } from 'clsx';

import { ROUTES } from '@/lib/routes';

type AdminPageHeaderProps = {
  description?: string;
  currentHref: string; // 지금 보고 있는 메뉴의 주소
};

const TABS = [
  { label: '대시보드', href: ROUTES.admin },
  { label: '회원 관리', href: ROUTES.adminUsers },
  { label: '게시글 관리', href: ROUTES.adminPosts },
  { label: '댓글 관리', href: ROUTES.adminComments },
  { label: '카테고리 · 작업 유형 · 도구', href: ROUTES.adminCategories },
];

export function AdminPageHeader({ description, currentHref }: AdminPageHeaderProps) {
  return (
    <header className="flex flex-wrap items-end justify-between gap-(--space-sm)">
      <div className="flex flex-col gap-2">
        <h1 className="text-(length:--fs-h2) leading-tight font-bold md:text-(length:--fs-h1)">
          관리자 페이지
        </h1>
        {description && (
          <p className="text-(length:--fs-body-sub) leading-5.5 text-(--text-sub)">{description}</p>
        )}
      </div>
      <nav aria-label="관리자 메뉴" className="flex flex-wrap gap-1">
        {TABS.map(({ label, href }) => {
          const isActive = href === currentHref;
          return (
            <Link
              key={href}
              href={href}
              aria-current={isActive ? 'page' : undefined}
              className={clsx(
                'flex h-9 items-center border px-3 text-(length:--fs-body-sub) leading-5.5 font-medium',
                isActive
                  ? 'border-(--text-muted) bg-(--text-muted) text-(--text-inverse)'
                  : 'border-(--border-default) text-(--text-sub)',
              )}
            >
              {label}
            </Link>
          );
        })}
      </nav>
    </header>
  );
}

'use client';

import Form from 'next/form';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { clsx } from 'clsx';
import { Search } from 'lucide-react';

import { ROUTES } from './common-routes';
import { HeaderActions } from './HeaderActions';
import { HeaderNav } from './HeaderNav';

import type { Viewer } from './types';

const PATHS_WITHOUT_HEADER: string[] = [
  ROUTES.login,
  ROUTES.signup,
  ROUTES.forgotPassword,
  ROUTES.resetPassword,
];

type HeaderBarProps = {
  viewer: Viewer;
};

export function HeaderBar({ viewer }: HeaderBarProps) {
  const pathname = usePathname();

  if (PATHS_WITHOUT_HEADER.includes(pathname)) return null;

  return (
    <header
      className={clsx(
        'header max-lg:flex! max-lg:h-auto! max-lg:flex-wrap max-lg:gap-x-(--space-sm) max-lg:gap-y-(--space-xs) max-lg:py-3!',
        viewer.role === 'admin' && 'header--admin',
      )}
    >
      <Link href={ROUTES.feed} className="header__logo max-lg:w-auto!">
        DOT
      </Link>
      <HeaderNav viewer={viewer} pathname={pathname} />
      {viewer.role === 'admin' && (
        <Form
          action={ROUTES.adminSearch}
          role="search"
          className="header__search max-lg:order-last max-lg:mr-0! max-lg:w-full!"
        >
          <div className="input-box">
            <Search className="size-4.5 shrink-0" />
            <input
              type="search"
              name="q"
              required
              aria-label="관리자 통합 검색"
              placeholder="회원, 게시글, 댓글"
            />
          </div>
        </Form>
      )}
      <HeaderActions viewer={viewer} />
    </header>
  );
}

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

// 글쓰기·수정 화면에는 위에 붙는 저장 버튼 줄이 따로 있어서, 헤더까지 붙으면 버튼이 가려진다
const WRITING_PATH_REGEX = /^\/posts\/(new|[^/]+\/edit)$/;

type HeaderBarProps = {
  viewer: Viewer;
};

export function HeaderBar({ viewer }: HeaderBarProps) {
  const pathname = usePathname();

  if (PATHS_WITHOUT_HEADER.includes(pathname)) return null;

  const isSticky = !WRITING_PATH_REGEX.test(pathname);

  return (
    <header
      className={clsx(
        'header max-lg:flex! max-lg:h-auto! max-lg:flex-wrap max-lg:gap-x-(--space-sm) max-lg:gap-y-(--space-xs) max-lg:py-3!',
        viewer.role === 'admin' && 'header--admin',
        isSticky && 'sticky top-0 z-40', // 스크롤해도 위에 붙어 있다. 토스트(z-50)보다는 아래에 둔다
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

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

// 퍼블리싱용 가짜 로그인 정보. { role: 'guest' }로 바꾸면 로그인 전 헤더가 보인다
const MOCK_VIEWER: Viewer = {
  role: 'user',
  name: '김서연',
  nickname: 'seoyeon_ux',
  hasNewNotification: true,
};

const MOCK_ADMIN: Viewer = {
  role: 'admin',
  name: '하니',
  nickname: 'hani',
  hasNewNotification: false,
};

export function Header() {
  const pathname = usePathname();
  // TODO: 로그인을 연결하면 주소가 아니라 실제 계정의 권한(role)으로 정한다
  const viewer = pathname.startsWith(ROUTES.admin) ? MOCK_ADMIN : MOCK_VIEWER;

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

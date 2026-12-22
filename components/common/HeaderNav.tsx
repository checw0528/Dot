import Link from 'next/link';

import { ROUTES } from './common-routes';

import type { Viewer } from './types';

type Menu = { label: string; href: string; isActive: boolean };

type HeaderNavProps = {
  viewer: Viewer;
  pathname: string;
};

export function HeaderNav({ viewer, pathname }: HeaderNavProps) {
  const isUnder = (path: string) => pathname === path || pathname.startsWith(`${path}/`);

  const menus: Menu[] = [
    {
      label: 'Main',
      href: ROUTES.feed,
      isActive: pathname === '/' || isUnder(ROUTES.feed) || isUnder(ROUTES.category),
    },
  ];

  if (viewer.role !== 'guest') {
    menus.push(
      {
        label: 'Portfolio',
        href: ROUTES.portfolio(viewer.nickname),
        isActive: isUnder(ROUTES.blog(viewer.nickname)), // 내 블로그일 때만. 남의 블로그는 표시 없음
      },
      {
        label: 'My Page',
        href: ROUTES.mypage,
        isActive: isUnder(ROUTES.mypage) && !isUnder(ROUTES.growth),
      },
      { label: 'Growth', href: ROUTES.growth, isActive: isUnder(ROUTES.growth) },
    );
  }
  if (viewer.role === 'admin') {
    menus.push({ label: 'Admin', href: ROUTES.admin, isActive: isUnder(ROUTES.admin) });
  }

  return (
    <nav aria-label="주요 메뉴" className="header__nav max-lg:order-last max-lg:w-full">
      {menus.map(({ label, href, isActive }) => (
        <Link
          key={label}
          href={href}
          aria-current={isActive ? 'page' : undefined}
          className="header__link"
        >
          {label}
        </Link>
      ))}
    </nav>
  );
}

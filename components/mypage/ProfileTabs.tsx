import Link from 'next/link';
import { clsx } from 'clsx';
import { Palette, ShieldUser, UserRound } from 'lucide-react';

import { ROUTES } from '@/lib/routes';

import type { ProfileTab } from './types';

type ProfileTabsProps = {
  activeTab: ProfileTab;
};

const TABS = [
  { id: 'basic', label: '기본 정보', href: ROUTES.profile, Icon: UserRound },
  {
    id: 'decorate',
    label: '프로필 꾸미기',
    href: `${ROUTES.profile}?tab=decorate`,
    Icon: Palette,
  },
  { id: 'account', label: '계정 관리', href: `${ROUTES.profile}?tab=account`, Icon: ShieldUser },
];

export function ProfileTabs({ activeTab }: ProfileTabsProps) {
  return (
    <nav
      aria-label="프로필 설정 항목"
      className="flex shrink-0 gap-1 border-(--border-default) px-(--space-sm) max-md:border-b md:h-59.75 md:w-51 md:flex-col md:border-r md:pt-(--space-sm)"
    >
      {TABS.map(({ id, label, href, Icon }) => (
        <Link
          key={id}
          href={href}
          scroll={false}
          aria-current={id === activeTab ? 'page' : undefined}
          className={clsx(
            'flex h-16 items-center gap-(--space-xs) border-b-3 px-(--space-xs) text-(length:--fs-body-sub) leading-5 font-bold whitespace-nowrap md:w-34 md:px-(--space-sm)',
            id === activeTab
              ? 'border-(--point-purple-dark) text-(--text-default)'
              : 'border-transparent text-(--text-sub)',
          )}
        >
          <Icon className="size-4 shrink-0" />
          {label}
        </Link>
      ))}
    </nav>
  );
}

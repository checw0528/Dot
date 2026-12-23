import Link from 'next/link';
import { ShieldUser, SquarePen } from 'lucide-react';

import { NotificationMenu } from '@/components/notification/NotificationMenu';

import { ROUTES } from './common-routes';
import { ProfileImage } from './ProfileImage';

import type { Viewer } from './types';

type HeaderActionsProps = {
  viewer: Viewer;
};

export function HeaderActions({ viewer }: HeaderActionsProps) {
  if (viewer.role === 'guest') {
    return (
      <div className="header__actions max-lg:ml-auto">
        <Link href={ROUTES.login} className="header__login">
          Login
        </Link>
        <Link href={ROUTES.signup} className="header__button header__button--signup">
          Create a New Account
        </Link>
      </div>
    );
  }

  const isAdmin = viewer.role === 'admin';
  const notificationMenu = (
    <NotificationMenu
      initialItems={viewer.notifications}
      initialUnreadCount={viewer.unreadNotificationCount}
      isAdminHeader={isAdmin}
    />
  );

  return (
    <div className="header__actions max-lg:ml-auto">
      {isAdmin && notificationMenu}

      <Link href={ROUTES.postNew} aria-label="Create a Portfolio" className="header__button">
        <SquarePen className="size-4" />
        <span className="max-sm:hidden">Create a Portfolio</span>
      </Link>

      {!isAdmin && notificationMenu}

      {isAdmin ? (
        <Link href={ROUTES.admin} className="header__admin-button">
          <ShieldUser className="size-4" />
          Admin
        </Link>
      ) : (
        <Link
          href={ROUTES.mypage}
          aria-label="마이페이지"
          className="header__avatar relative overflow-hidden"
        >
          {viewer.avatarUrl ? (
            <ProfileImage src={viewer.avatarUrl} sizes="37px" />
          ) : (
            [...viewer.nickname][0]
          )}
        </Link>
      )}
    </div>
  );
}

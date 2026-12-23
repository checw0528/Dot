import Link from 'next/link';
import { clsx } from 'clsx';
import { Bell, ShieldUser, SquarePen } from 'lucide-react';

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

  return (
    <div className="header__actions max-lg:ml-auto">
      <Link href={ROUTES.postNew} aria-label="Create a Portfolio" className="header__button">
        <SquarePen className="size-4" />
        <span className="max-sm:hidden">Create a Portfolio</span>
      </Link>

      {viewer.role === 'admin' ? (
        <Link href={ROUTES.admin} className="header__admin-button">
          <ShieldUser className="size-4" />
          Admin
        </Link>
      ) : (
        <>
          {/* TODO: 알림 창은 components/notification/에서 연결한다 (담당: 채찬욱) */}
          <button
            type="button"
            aria-label={viewer.hasNewNotification ? '알림, 새 알림 있음' : '알림'}
            className={clsx(
              'header__noti mr-2 cursor-pointer',
              viewer.hasNewNotification && 'header__noti--new',
            )}
          >
            <Bell className="size-full" />
          </button>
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
        </>
      )}
    </div>
  );
}

import Link from 'next/link';
import { ArrowLeft, Search, SlidersHorizontal } from 'lucide-react';

import { ProfileImage } from '@/components/common/ProfileImage';
import { NotificationMenu } from '@/components/notification/NotificationMenu';
import { ROUTES } from '@/lib/routes';

import type { KeyboardEvent } from 'react';
import type { Viewer } from '@/components/common/types';

// 알림 창이 열려 있을 때 Esc를 누르면 알림 창만 닫고 목록 팝업은 그대로 둔다.
const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
  const isMenuOpen = event.currentTarget.querySelector('[aria-expanded="true"]') !== null;
  if (event.key === 'Escape' && isMenuOpen) event.preventDefault();
};

type CategoryPostsHeaderProps = {
  titleId: string;
  categoryName: string;
  keyword: string;
  viewer: Viewer;
  onClose: () => void;
  onSearchOpen: () => void;
};

export function CategoryPostsHeader({
  titleId,
  categoryName,
  keyword,
  viewer,
  onClose,
  onSearchOpen,
}: CategoryPostsHeaderProps) {
  return (
    <div className="relative flex flex-col gap-(--space-sm) lg:h-9.5 lg:flex-row lg:items-center">
      <div className="flex items-center gap-(--space-sm)">
        <button
          type="button"
          onClick={onClose}
          aria-label="뒤로 가기"
          className="grid size-8 cursor-pointer place-items-center rounded-(--radius-sm) border border-(--border-default) bg-(--bg-default)"
        >
          <ArrowLeft className="size-3.5" aria-hidden />
        </button>
        <h2 id={titleId} className="text-(length:--fs-h2) leading-9 font-bold tracking-tight">
          {categoryName}
        </h2>
      </div>

      <div className="relative h-9.5 w-full lg:absolute lg:left-1/2 lg:w-80 lg:-translate-x-1/2">
        <Search
          className="absolute top-1/2 left-3 size-4 -translate-y-1/2 text-(--bg-charcoal)"
          aria-hidden
        />
        <input
          type="search"
          readOnly
          value={keyword}
          onClick={onSearchOpen}
          placeholder="Search"
          aria-label={`${categoryName} 포트폴리오 검색`}
          className="size-full rounded-lg border border-(--bg-sub) bg-(--bg-sub) pr-9 pl-9 text-(length:--fs-body) placeholder:text-(--bg-charcoal)"
        />
        <button
          type="button"
          onClick={onSearchOpen}
          aria-label="검색 필터 열기"
          className="absolute top-1/2 right-2 grid size-6 -translate-y-1/2 cursor-pointer place-items-center"
        >
          <SlidersHorizontal className="size-3.5" aria-hidden />
        </button>
      </div>

      {viewer.role !== 'guest' && (
        // 좁은 화면에서는 알림 창이 팝업 밖으로 잘리지 않게 너비와 기준 위치를 맞춘다.
        <div
          onKeyDown={handleKeyDown}
          className="absolute top-0 right-0 z-30 flex items-center gap-1 lg:-top-4 lg:-right-2.5 max-sm:[&_section]:w-[calc(100vw-6rem)] max-sm:[&>div]:static"
        >
          <NotificationMenu
            initialItems={viewer.notifications}
            initialUnreadCount={viewer.unreadNotificationCount}
          />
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
        </div>
      )}
    </div>
  );
}

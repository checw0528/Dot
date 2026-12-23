import Link from 'next/link';
import { ArrowLeft, Bell, Search, SlidersHorizontal } from 'lucide-react';

import { ProfileImage } from '@/components/common/ProfileImage';
import { ROUTES } from '@/lib/routes';

import type { Viewer } from '@/components/common/types';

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
        <div className="absolute top-0 right-0 flex items-center gap-1 lg:-top-4 lg:-right-2.5">
          {/* TODO: components/notification/이 생기면 알림 버튼을 그 컴포넌트로 바꾼다. */}
          <button
            type="button"
            aria-label={viewer.hasNewNotification ? '알림, 새 알림 있음' : '알림'}
            className="relative grid size-8 cursor-pointer place-items-center rounded-full border border-(--border-default) bg-(--bg-default)"
          >
            <Bell className="size-4" aria-hidden />
            {viewer.hasNewNotification && (
              <span className="absolute top-1.5 right-1.5 size-1.5 rounded-full bg-(--raw-noti)" />
            )}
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
        </div>
      )}
    </div>
  );
}

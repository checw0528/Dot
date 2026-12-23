import { ArrowLeft, Bell, Search, SlidersHorizontal } from 'lucide-react';

type CategoryPostsHeaderProps = {
  titleId: string;
  categoryName: string;
  onClose: () => void;
  onSearchOpen: () => void;
};

export function CategoryPostsHeader({
  titleId,
  categoryName,
  onClose,
  onSearchOpen,
}: CategoryPostsHeaderProps) {
  return (
    <div className="relative flex flex-col gap-(--space-sm) lg:h-9.5 lg:flex-row lg:items-center">
      <div className="flex items-center gap-(--space-sm)">
        {/* TODO: 뒤로 가기를 연결하면 router.back() 또는 ROUTES.feed 링크로 바꾼다. */}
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
          onFocus={onSearchOpen}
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

      {/* TODO: components/notification/이 생기면 알림 버튼을 그 컴포넌트로 바꾼다. */}
      <div className="absolute top-0 right-0 flex items-center gap-1 lg:-top-4 lg:-right-2.5">
        <button
          type="button"
          aria-label="새 알림 있음"
          className="relative grid size-8 cursor-pointer place-items-center rounded-full border border-(--border-default) bg-(--bg-default)"
        >
          <Bell className="size-4" aria-hidden />
          <span className="absolute top-1.5 right-1.5 size-1.5 rounded-full bg-(--raw-noti)" />
        </button>
        <span className="header__avatar">이</span>
      </div>
    </div>
  );
}

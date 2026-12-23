import { Check, ChevronDown } from 'lucide-react';

import type { PostSort } from './types';

const SORT_LABELS: Record<PostSort, string> = {
  popular: '인기순',
  latest: '최신순',
  views: '조회순',
  oldest: '오래된순',
};

const SORT_OPTIONS: PostSort[] = ['popular', 'latest', 'views', 'oldest'];

type SortMenuProps = {
  sort: PostSort;
  isOpen: boolean;
  onToggle: () => void;
};

// TODO: 정렬을 연결하면 메뉴 항목을 ?sort= 쿼리를 바꾸는 링크로 바꾼다.
export function SortMenu({ sort, isOpen, onToggle }: SortMenuProps) {
  return (
    <div className="relative">
      <button
        type="button"
        onClick={onToggle}
        aria-haspopup="menu"
        aria-expanded={isOpen}
        className="flex h-6 cursor-pointer items-center gap-1 rounded-(--radius-sm) border border-(--border-default) bg-(--bg-default) px-3 text-(length:--fs-body-sub) leading-5.5 font-medium tracking-tight"
      >
        {SORT_LABELS[sort]}
        <ChevronDown className="size-3" aria-hidden />
      </button>

      {isOpen && (
        <ul
          role="menu"
          aria-label="정렬 옵션"
          className="absolute top-full right-0 z-10 mt-1 w-36 rounded-2xl border border-(--text-muted) bg-(--bg-default) py-1.25 shadow-lg lg:-right-8"
        >
          {SORT_OPTIONS.map((option) => (
            <li key={option} role="none">
              <button
                type="button"
                role="menuitemradio"
                aria-checked={option === sort}
                className="type-caption flex w-full cursor-pointer items-center justify-between px-3 py-1.5 aria-checked:bg-(--border-default)"
              >
                {SORT_LABELS[option]}
                {option === sort && <Check className="size-4" aria-hidden />}
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

import Link from 'next/link';
import { Check, ChevronDown } from 'lucide-react';

import { SORT_LABELS, SORT_OPTIONS } from './category-query';

import type { PostSort } from './types';

type SortMenuProps = {
  sort: PostSort;
  isOpen: boolean;
  onToggle: () => void;
  onSelect: () => void;
  getHref: (sort: PostSort) => string;
};

export function SortMenu({ sort, isOpen, onToggle, onSelect, getHref }: SortMenuProps) {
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
              <Link
                href={getHref(option)}
                onClick={onSelect}
                role="menuitemradio"
                aria-checked={option === sort}
                className="type-caption flex w-full items-center justify-between px-3 py-1.5 aria-checked:bg-(--border-default)"
              >
                {SORT_LABELS[option]}
                {option === sort && <Check className="size-4" aria-hidden />}
              </Link>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

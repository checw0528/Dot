'use client';

import { useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

import { CategoryPostCard } from './CategoryPostCard';
import { CategoryPostsHeader } from './CategoryPostsHeader';
import { Pagination } from './Pagination';
import { SearchFilterDialog } from './SearchFilterDialog';
import { SortMenu } from './SortMenu';

import type {
  Category,
  CategoryPost,
  CategorySlug,
  PostSort,
  SearchCategoryFilter,
  SearchResult,
} from './types';

export type CategoryPanel = 'none' | 'sort' | 'search';

type CategoryPostsModalProps = {
  category: Category;
  posts: CategoryPost[];
  currentPage: number;
  totalPages: number;
  sort?: PostSort;
  initialPanel?: CategoryPanel;
  search: {
    keyword?: string;
    categoryFilters: SearchCategoryFilter[];
    toolsByCategory: Record<Exclude<CategorySlug, 'all'>, string[]>;
    recentKeywords: string[];
    results: SearchResult[];
  };
};

// 렌더링되면 바로 열린다. Esc 키로도 닫힌다.
// 첫 버튼에 포커스 테두리가 생기지 않도록 포커스는 팝업 자체에 둔다.
const openDialog = (dialog: HTMLDialogElement | null) => {
  if (!dialog || dialog.open) return;
  dialog.showModal();
  dialog.focus();
};

export function CategoryPostsModal({
  category,
  posts,
  currentPage,
  totalPages,
  sort = 'popular',
  initialPanel = 'none',
  search,
}: CategoryPostsModalProps) {
  const [isOpen, setIsOpen] = useState(true);
  const [openPanel, setOpenPanel] = useState<CategoryPanel>(initialPanel);

  // 전체(all)는 모든 분야의 도구를 겹치지 않게 모아 보여준다.
  const toolNames =
    category.slug === 'all'
      ? [...new Set(Object.values(search.toolsByCategory).flat())]
      : search.toolsByCategory[category.slug];

  const handleClose = () => setIsOpen(false);
  const handleSortToggle = () => setOpenPanel((prev) => (prev === 'sort' ? 'none' : 'sort'));
  const handleSearchOpen = () => setOpenPanel('search');
  const handlePanelClose = () => setOpenPanel('none');

  if (!isOpen) return null;

  return (
    <dialog
      ref={openDialog}
      tabIndex={-1}
      onClose={handleClose}
      aria-labelledby="category-posts-title"
      className="m-auto w-11/12 max-w-330 rounded-(--radius-md) border border-(--border-default) bg-(--bg-default) p-(--space-md) text-(--text-default) shadow-2xl outline-none backdrop:bg-(--raw-logo)/50"
    >
      <CategoryPostsHeader
        titleId="category-posts-title"
        categoryName={category.name}
        onClose={handleClose}
        onSearchOpen={handleSearchOpen}
      />

      <div className="mt-(--space-xs) flex justify-end lg:-mt-1 lg:pr-17">
        <SortMenu sort={sort} isOpen={openPanel === 'sort'} onToggle={handleSortToggle} />
      </div>

      <section aria-label={`${category.name} 포트폴리오 목록`} className="mt-1.5 flex items-center">
        <button
          type="button"
          aria-label="이전 목록"
          className="mr-5 hidden size-8 shrink-0 cursor-pointer place-items-center rounded-full border border-(--border-default) bg-(--bg-default) lg:grid"
        >
          <ChevronLeft className="size-3.5" aria-hidden />
        </button>
        <ul className="grid flex-1 grid-cols-2 gap-(--space-sm) lg:grid-cols-4">
          {posts.map((post) => (
            <li key={post.id}>
              <CategoryPostCard post={post} />
            </li>
          ))}
        </ul>
        <button
          type="button"
          aria-label="다음 목록"
          className="ml-5 hidden size-8 shrink-0 cursor-pointer place-items-center rounded-full border border-(--border-default) bg-(--bg-default) lg:grid"
        >
          <ChevronRight className="size-3.5" aria-hidden />
        </button>
      </section>

      <div className="mt-(--space-sm)">
        <Pagination currentPage={currentPage} totalPages={totalPages} />
      </div>

      {openPanel === 'search' && (
        <SearchFilterDialog
          keyword={search.keyword}
          selectedSlug={category.slug}
          categoryFilters={search.categoryFilters}
          toolNames={toolNames}
          recentKeywords={search.recentKeywords}
          results={search.results}
          onClose={handlePanelClose}
        />
      )}
    </dialog>
  );
}

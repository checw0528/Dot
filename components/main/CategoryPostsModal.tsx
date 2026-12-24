'use client';

import { useId, useLayoutEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { ChevronLeft, ChevronRight } from 'lucide-react';

import { ROUTES } from '@/lib/routes';

import { getCategoryHref } from './category-query';
import { CategoryPostCard } from './CategoryPostCard';
import { CategoryPostsHeader } from './CategoryPostsHeader';
import { Pagination } from './Pagination';
import { SearchFilterDialog } from './SearchFilterDialog';
import { SortMenu } from './SortMenu';

import type { MouseEvent } from 'react';
import type { Viewer } from '@/components/common/types';
import type { Category, CategoryPost, CategoryQuery, SearchTool } from './types';

type CategoryPanel = 'none' | 'sort' | 'search';

type CategoryPostsModalProps = {
  category: Category;
  categories: Category[];
  query: CategoryQuery;
  posts: CategoryPost[];
  totalCount: number;
  totalPages: number;
  tools: SearchTool[];
  viewer: Viewer;
};

const ARROW_CLASS =
  'size-8 shrink-0 place-items-center rounded-full border border-(--border-default) bg-(--bg-default)';

// 팝업 바깥의 어두운 바탕은 dialog에 딸려 있어서, 누른 위치로 안팎을 구분한다.
const isBackdropEvent = ({ target, currentTarget, clientX, clientY }: MouseEvent<HTMLElement>) => {
  if (target !== currentTarget) return false;
  const { left, right, top, bottom } = currentTarget.getBoundingClientRect();
  return clientX < left || clientX > right || clientY < top || clientY > bottom;
};

export function CategoryPostsModal({
  category,
  categories,
  query,
  posts,
  totalCount,
  totalPages,
  tools,
  viewer,
}: CategoryPostsModalProps) {
  const router = useRouter();
  const titleId = useId();
  const dialogRef = useRef<HTMLDialogElement>(null);
  const isBackdropPressedRef = useRef(false);
  const [openPanel, setOpenPanel] = useState<CategoryPanel>(query.isSearchOpen ? 'search' : 'none');

  // 뒤로 가기 등으로 주소의 ?panel= 값이 바뀌면 검색 팝업도 맞춰 열고 닫는다.
  const [wasSearchOpen, setWasSearchOpen] = useState(query.isSearchOpen);
  if (wasSearchOpen !== query.isSearchOpen) {
    setWasSearchOpen(query.isSearchOpen);
    setOpenPanel(query.isSearchOpen ? 'search' : 'none');
  }

  // Next.js는 떠난 화면을 숨겨 두므로, 떠날 때 닫지 않으면 다음 화면을 누를 수 없다.
  // 첫 버튼에 포커스 테두리가 생기지 않도록 포커스는 팝업 자체에 둔다.
  useLayoutEffect(() => {
    const dialog = dialogRef.current;
    dialog?.showModal();
    dialog?.focus();
    return () => dialog?.close();
  }, []);

  const isFiltered = query.keyword !== '' || query.toolIds.length > 0;
  // 목록 안에서 이동할 때는 검색 팝업을 닫은 주소로 간다.
  const getHref = (changes: Partial<CategoryQuery>) =>
    getCategoryHref(category.slug, { ...query, isSearchOpen: false, ...changes });

  // 옆 카테고리로 넘어간다. 끝에서 넘기면 반대쪽 끝으로 이어지고, 정렬은 유지한다.
  const categoryIndex = categories.findIndex(({ slug }) => slug === category.slug);
  const getMovedCategory = (amount: number) =>
    categories[(categoryIndex + amount + categories.length) % categories.length];
  const previousCategory = getMovedCategory(-1);
  const nextCategory = getMovedCategory(1);
  const previousHref = getCategoryHref(previousCategory.slug, { sort: query.sort });
  const nextHref = getCategoryHref(nextCategory.slug, { sort: query.sort });

  const conditions = [
    query.keyword && `'${query.keyword}'`,
    ...tools.filter(({ id }) => query.toolIds.includes(id)).map(({ name }) => name),
  ].filter(Boolean);

  // 팝업을 먼저 닫고 주소를 바꾼다. 그래야 이동을 기다리지 않고 바로 사라진다.
  const handleClose = () => dialogRef.current?.close();
  // 다른 화면으로 떠나며 닫힌 경우는 건너뛴다.
  const handleDialogClose = () => {
    if (dialogRef.current && !dialogRef.current.open) router.push(ROUTES.feed);
  };
  // 바탕을 눌러도 메인으로 나간다. 팝업 안에서 끌다가 바탕에서 손을 뗀 경우는 건너뛴다.
  const handlePointerDown = (event: MouseEvent<HTMLDialogElement>) => {
    isBackdropPressedRef.current = isBackdropEvent(event);
  };
  const handleBackdropClick = (event: MouseEvent<HTMLDialogElement>) => {
    if (isBackdropPressedRef.current && isBackdropEvent(event)) handleClose();
  };
  const handleSortToggle = () => setOpenPanel((prev) => (prev === 'sort' ? 'none' : 'sort'));
  const handleSearchOpen = () => setOpenPanel('search');
  const handlePanelClose = () => setOpenPanel('none');

  return (
    <dialog
      ref={dialogRef}
      tabIndex={-1}
      onClose={handleDialogClose}
      onPointerDown={handlePointerDown}
      onClick={handleBackdropClick}
      aria-labelledby={titleId}
      className="m-auto w-11/12 max-w-330 rounded-(--radius-md) border border-(--border-default) bg-(--bg-default) p-(--space-md) text-(--text-default) opacity-0 shadow-2xl transition-[opacity,display,overlay] transition-discrete duration-200 outline-none backdrop:bg-(--raw-logo)/50 backdrop:opacity-0 backdrop:transition-[opacity,display,overlay] backdrop:transition-discrete backdrop:duration-200 open:opacity-100 open:backdrop:opacity-100 motion-reduce:transition-none motion-reduce:backdrop:transition-none starting:open:opacity-0 starting:open:backdrop:opacity-0"
    >
      <CategoryPostsHeader
        titleId={titleId}
        categoryName={category.name}
        keyword={query.keyword}
        viewer={viewer}
        onClose={handleClose}
        onSearchOpen={handleSearchOpen}
      />

      <div className="mt-(--space-xs) flex flex-wrap items-center gap-(--space-xs) lg:-mt-1 lg:pr-17 lg:pl-13">
        <div className="flex gap-1 lg:hidden">
          <Link
            href={previousHref}
            aria-label={`이전 카테고리 ${previousCategory.name}`}
            className={`grid ${ARROW_CLASS}`}
          >
            <ChevronLeft className="size-3.5" aria-hidden />
          </Link>
          <Link
            href={nextHref}
            aria-label={`다음 카테고리 ${nextCategory.name}`}
            className={`grid ${ARROW_CLASS}`}
          >
            <ChevronRight className="size-3.5" aria-hidden />
          </Link>
        </div>
        {isFiltered && (
          <p className="type-caption flex min-w-0 flex-wrap items-center gap-x-(--space-xs) text-(--text-sub)">
            <span className="wrap-anywhere">
              {conditions.length > 0 && `${conditions.join(' · ')} · `}
              {totalCount.toLocaleString('ko-KR')}건
            </span>
            <Link
              href={getCategoryHref('all', { keyword: query.keyword, sort: query.sort })}
              className="text-(--point-purple-dark) underline"
            >
              필터 초기화
            </Link>
          </p>
        )}
        <div className="ml-auto">
          <SortMenu
            sort={query.sort}
            isOpen={openPanel === 'sort'}
            onToggle={handleSortToggle}
            onSelect={handlePanelClose}
            getHref={(sort) => getHref({ sort, page: 1 })}
          />
        </div>
      </div>

      <section
        aria-label={`${category.name} 포트폴리오 목록`}
        className="mt-1.5 flex min-h-120 items-center"
      >
        <Link
          href={previousHref}
          aria-label={`이전 카테고리 ${previousCategory.name}`}
          className={`mr-5 hidden lg:grid ${ARROW_CLASS}`}
        >
          <ChevronLeft className="size-3.5" aria-hidden />
        </Link>
        {posts.length > 0 ? (
          <ul className="grid flex-1 grid-cols-2 gap-(--space-sm) self-start lg:grid-cols-4">
            {posts.map((post) => (
              <li key={post.id}>
                <CategoryPostCard post={post} isLoggedIn={viewer.role !== 'guest'} />
              </li>
            ))}
          </ul>
        ) : (
          <p className="flex-1 text-center text-(--text-sub)">
            {isFiltered ? '일치하는 포트폴리오가 없어요.' : '아직 등록된 포트폴리오가 없어요.'}
          </p>
        )}
        <Link
          href={nextHref}
          aria-label={`다음 카테고리 ${nextCategory.name}`}
          className={`ml-5 hidden lg:grid ${ARROW_CLASS}`}
        >
          <ChevronRight className="size-3.5" aria-hidden />
        </Link>
      </section>

      {posts.length > 0 && (
        <div className="mt-(--space-sm)">
          <Pagination
            currentPage={query.page}
            totalPages={totalPages}
            getHref={(page) => getHref({ page })}
          />
        </div>
      )}

      {openPanel === 'search' && (
        <SearchFilterDialog
          category={category}
          categories={categories}
          query={query}
          tools={tools}
          posts={posts}
          totalCount={totalCount}
          onClose={handlePanelClose}
        />
      )}
    </dialog>
  );
}

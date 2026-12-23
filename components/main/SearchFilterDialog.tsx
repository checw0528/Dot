import { RotateCw, X } from 'lucide-react';

import { SearchEmptyState } from './SearchEmptyState';
import { SearchResultItem } from './SearchResultItem';

import type { CategorySlug, SearchCategoryFilter, SearchResult } from './types';

type SearchFilterDialogProps = {
  keyword?: string;
  selectedSlug: CategorySlug;
  categoryFilters: SearchCategoryFilter[];
  toolNames: string[];
  recentKeywords: string[];
  results: SearchResult[];
  onClose: () => void;
};

// TODO: 검색을 연결하면 칩과 입력값을 ?q=, ?category=, ?tool= 쿼리로 바꾼다.
export function SearchFilterDialog({
  keyword = '',
  selectedSlug,
  categoryFilters,
  toolNames,
  recentKeywords,
  results,
  onClose,
}: SearchFilterDialogProps) {
  const selectedFilter = categoryFilters.find((filter) => filter.slug === selectedSlug);
  const toolTitle = selectedSlug === 'all' ? '도구' : `${selectedFilter?.label} 도구`;

  return (
    <div
      role="dialog"
      aria-label="통합 검색 및 필터"
      className="absolute inset-x-(--space-sm) top-18 z-20 mx-auto max-w-140 rounded-2xl border border-(--bg-charcoal) bg-(--bg-default) p-(--space-sm) shadow-xl"
    >
      <div className="flex items-center gap-(--space-xs) border-b border-(--border-default) pb-1">
        <label
          htmlFor="category-search-keyword"
          className="text-(length:--fs-h3) leading-7 font-medium tracking-tight"
        >
          검색
        </label>
        <input
          id="category-search-keyword"
          type="search"
          defaultValue={keyword}
          placeholder="제목, 본문, 태그(#)를 입력해 보세요"
          className="min-w-0 flex-1 px-1 text-(length:--fs-body-sub) leading-5.5 tracking-tight outline-none placeholder:text-(--text-default)"
        />
        <button
          type="button"
          onClick={onClose}
          aria-label="검색 닫기"
          className="grid size-8 shrink-0 cursor-pointer place-items-center rounded-full bg-(--bg-default)"
        >
          <X className="size-3.5" aria-hidden />
        </button>
      </div>

      {recentKeywords.length > 0 && (
        <div className="mt-(--space-xs) flex flex-wrap items-center gap-1 pl-2.5">
          <p className="type-caption mr-1 text-(--text-sub)">최근 검색어</p>
          <ul className="flex flex-wrap gap-1">
            {recentKeywords.map((recentKeyword) => (
              <li
                key={recentKeyword}
                className="type-caption flex items-center gap-1 rounded-lg border border-(--border-default) py-0.5 pr-1.5 pl-2 text-(--text-sub)"
              >
                <button type="button" className="cursor-pointer">
                  {recentKeyword}
                </button>
                <button
                  type="button"
                  aria-label={`최근 검색어 ${recentKeyword} 삭제`}
                  className="cursor-pointer"
                >
                  <X className="size-3.5" aria-hidden />
                </button>
              </li>
            ))}
          </ul>
        </div>
      )}

      <div className="mt-(--space-sm) border-b border-(--border-default) pb-(--space-sm)">
        <p className="type-caption">카테고리</p>
        <ul className="mt-1 flex flex-wrap gap-0.75">
          {categoryFilters.map((filter) => (
            <li key={filter.slug} className="flex">
              <button
                type="button"
                aria-pressed={filter.slug === selectedSlug}
                className="type-caption h-5 min-w-16 cursor-pointer rounded-full border border-(--text-muted) bg-(--bg-sub) px-3.5 aria-pressed:border-(--button-primary) aria-pressed:bg-(--button-primary) aria-pressed:text-(--text-inverse)"
              >
                {filter.label}
              </button>
            </li>
          ))}
        </ul>
      </div>

      <div className="mt-1 border-b border-(--border-default) pb-1">
        <p className="type-caption">{toolTitle}</p>
        <ul className="mt-1 flex flex-wrap gap-0.75">
          {toolNames.map((toolName) => (
            <li key={toolName} className="flex">
              <button
                type="button"
                aria-pressed={false}
                className="type-caption cursor-pointer rounded-(--radius-sm) border border-(--point-purple) bg-(--bg-default) px-1.5 text-(--point-purple-dark)"
              >
                {toolName}
              </button>
            </li>
          ))}
        </ul>
        <div className="mt-1 flex justify-end">
          <button
            type="button"
            className="type-caption flex cursor-pointer items-center gap-1.5 text-(--point-purple-dark)"
          >
            <RotateCw className="size-3.5" aria-hidden />
            필터 초기화
          </button>
        </div>
      </div>

      <section aria-labelledby="category-search-result-title" className="mt-1">
        <div className="type-caption flex items-center justify-between text-(--text-sub)">
          <h3 id="category-search-result-title">검색 결과</h3>
          <p>{results.length}건</p>
        </div>
        <div className="mt-1">
          {results.length > 0 ? (
            <ul className="flex flex-col gap-1.5">
              {results.map((result) => (
                <SearchResultItem key={result.id} result={result} />
              ))}
            </ul>
          ) : (
            <SearchEmptyState />
          )}
        </div>
      </section>
    </div>
  );
}

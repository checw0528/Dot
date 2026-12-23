import { useId, useOptimistic, useTransition } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { RotateCw, X } from 'lucide-react';

import { getCategoryHref } from './category-query';
import { SearchEmptyState } from './SearchEmptyState';
import { SearchResultItem } from './SearchResultItem';
import { useRecentKeywords } from './useRecentKeywords';

import type { FormEvent } from 'react';
import type { Category, CategoryPost, CategoryQuery, CategorySlug, SearchTool } from './types';

// 팝업에는 앞의 몇 개만 보여주고, 나머지는 뒤의 목록에서 본다.
const RESULT_COUNT = 4;

type SearchFilterDialogProps = {
  category: Category;
  categories: Category[];
  query: CategoryQuery;
  tools: SearchTool[];
  posts: CategoryPost[];
  totalCount: number;
  onClose: () => void;
};

// 고른 값은 모두 주소에 담는다. 그래서 새로고침하거나 뒤로 가도 그대로 남는다.
export function SearchFilterDialog({
  category,
  categories,
  query,
  tools,
  posts,
  totalCount,
  onClose,
}: SearchFilterDialogProps) {
  const router = useRouter();
  // 누른 칩은 결과가 오기 전에 바로 바꿔 보여주고, 이동이 끝나면 실제 값을 따른다.
  const [isPending, startTransition] = useTransition();
  const [selected, setSelected] = useOptimistic({ slug: category.slug, toolIds: query.toolIds });
  // 떠난 화면이 숨겨진 채 남아 있어도 id가 겹치지 않게 한다.
  const keywordId = useId();
  const resultTitleId = useId();
  const { keywords: recentKeywords, addKeyword, removeKeyword } = useRecentKeywords();

  const toolTitle = category.slug === 'all' ? '도구' : `${category.name} 도구`;
  // 필터(분야·도구)만 풀고 검색어와 정렬은 그대로 둔다.
  const resetHref = getCategoryHref('all', {
    keyword: query.keyword,
    sort: query.sort,
    isSearchOpen: true,
  });

  // 조건을 바꾸면 1페이지부터 다시 보여준다.
  const search = (changes: Partial<CategoryQuery>) =>
    startTransition(() => {
      if (changes.toolIds) setSelected({ slug: category.slug, toolIds: changes.toolIds });
      router.push(
        getCategoryHref(category.slug, { ...query, page: 1, isSearchOpen: true, ...changes }),
      );
    });

  // 분야마다 도구가 달라서 고른 도구는 넘기지 않는다.
  const getChipHref = (slug: CategorySlug) =>
    getCategoryHref(slug, { keyword: query.keyword, sort: query.sort, isSearchOpen: true });

  const handleCategorySelect = (slug: CategorySlug) =>
    startTransition(() => {
      setSelected({ slug, toolIds: [] });
      router.push(getChipHref(slug));
    });

  const handleKeywordSearch = (keyword: string) => {
    if (keyword) addKeyword(keyword);
    search({ keyword });
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    handleKeywordSearch(String(new FormData(event.currentTarget).get('q') ?? '').trim());
  };

  const handleToolToggle = (toolId: number) => {
    const toolIds = selected.toolIds.includes(toolId)
      ? selected.toolIds.filter((id) => id !== toolId)
      : [...selected.toolIds, toolId];
    search({ toolIds });
  };

  return (
    <div
      role="dialog"
      aria-label="통합 검색 및 필터"
      className="absolute inset-x-(--space-sm) top-18 z-20 mx-auto max-w-140 rounded-2xl border border-(--bg-charcoal) bg-(--bg-default) p-(--space-sm) shadow-xl"
    >
      <form
        role="search"
        onSubmit={handleSubmit}
        className="flex items-center gap-(--space-xs) border-b border-(--border-default) pb-1"
      >
        <label
          htmlFor={keywordId}
          className="text-(length:--fs-h3) leading-7 font-medium tracking-tight"
        >
          검색
        </label>
        <input
          key={query.keyword}
          id={keywordId}
          name="q"
          type="search"
          maxLength={100}
          defaultValue={query.keyword}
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
      </form>

      {recentKeywords.length > 0 && (
        <div className="mt-(--space-xs) flex flex-wrap items-center gap-1 pl-2.5">
          <p className="type-caption mr-1 text-(--text-sub)">최근 검색어</p>
          <ul className="flex flex-wrap gap-1">
            {recentKeywords.map((recentKeyword) => (
              <li
                key={recentKeyword}
                className="type-caption flex items-center gap-1 rounded-lg border border-(--border-default) py-0.5 pr-1.5 pl-2 text-(--text-sub)"
              >
                <button
                  type="button"
                  onClick={() => handleKeywordSearch(recentKeyword)}
                  className="cursor-pointer"
                >
                  {recentKeyword}
                </button>
                <button
                  type="button"
                  onClick={() => removeKeyword(recentKeyword)}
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
          {categories.map(({ slug, name }) => (
            <li key={slug} className="flex">
              <Link
                href={getChipHref(slug)}
                onNavigate={(event) => {
                  event.preventDefault();
                  handleCategorySelect(slug);
                }}
                aria-current={slug === selected.slug ? 'true' : undefined}
                className="type-caption flex h-5 min-w-16 items-center justify-center rounded-full border border-(--text-muted) bg-(--bg-sub) px-3.5 aria-[current=true]:border-(--button-primary) aria-[current=true]:bg-(--button-primary) aria-[current=true]:text-(--text-inverse)"
              >
                {slug === 'all' ? '전체' : name}
              </Link>
            </li>
          ))}
        </ul>
      </div>

      <div className="mt-1 border-b border-(--border-default) pb-1">
        <p className="type-caption">{toolTitle}</p>
        <ul className="mt-1 flex flex-wrap gap-0.75">
          {tools.map((tool) => (
            <li key={tool.id} className="flex">
              <button
                type="button"
                onClick={() => handleToolToggle(tool.id)}
                aria-pressed={selected.toolIds.includes(tool.id)}
                className="type-caption cursor-pointer rounded-(--radius-sm) border border-(--point-purple) bg-(--bg-default) px-1.5 text-(--point-purple-dark) aria-pressed:bg-(--point-purple-dark) aria-pressed:text-(--text-inverse)"
              >
                {tool.name}
              </button>
            </li>
          ))}
        </ul>
        <div className="mt-1 flex justify-end">
          <Link
            href={resetHref}
            className="type-caption flex items-center gap-1.5 text-(--point-purple-dark)"
          >
            <RotateCw className="size-3.5" aria-hidden />
            필터 초기화
          </Link>
        </div>
      </div>

      <section
        aria-labelledby={resultTitleId}
        aria-busy={isPending}
        className="mt-1 transition-opacity aria-busy:opacity-50"
      >
        <div className="type-caption flex items-center justify-between text-(--text-sub)">
          <h3 id={resultTitleId}>검색 결과</h3>
          <p>{totalCount.toLocaleString('ko-KR')}건</p>
        </div>
        <div className="mt-1">
          {posts.length > 0 ? (
            <ul className="flex flex-col gap-1.5">
              {posts.slice(0, RESULT_COUNT).map((post) => (
                <SearchResultItem key={post.id} post={post} />
              ))}
            </ul>
          ) : (
            <SearchEmptyState resetHref={resetHref} allPostsHref={getCategoryHref('all')} />
          )}
        </div>
        {totalCount > RESULT_COUNT && (
          <button
            type="button"
            onClick={onClose}
            className="type-caption mx-auto mt-1.5 block cursor-pointer text-(--point-purple-dark)"
          >
            목록에서 모두 보기
          </button>
        )}
      </section>
    </div>
  );
}

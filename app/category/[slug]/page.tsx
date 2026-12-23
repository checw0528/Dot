import { notFound } from 'next/navigation';
import { Suspense } from 'react';

import { CategoryPostsModal } from '@/components/main/CategoryPostsModal';
import { MainFeed } from '@/components/main/MainFeed';
import {
  MOCK_CATEGORIES,
  MOCK_CATEGORY_POSTS,
  MOCK_DEADLINE,
  MOCK_RECENT_KEYWORDS,
  MOCK_SEARCH_RESULTS,
  MOCK_TOOLS_BY_CATEGORY,
  MOCK_TOTAL_PAGES,
  SEARCH_CATEGORY_FILTERS,
} from '@/components/main/mock-data';

import type { CategoryPanel } from '@/components/main/CategoryPostsModal';

type CategoryPageProps = {
  params: Promise<{ slug: string }>;
  searchParams: Promise<{ preview?: string | string[] }>;
};

export default function CategoryPage({ params, searchParams }: CategoryPageProps) {
  return (
    <>
      <MainFeed categories={MOCK_CATEGORIES} deadline={MOCK_DEADLINE} isLoggedIn />
      <Suspense>
        <CategoryContent params={params} searchParams={searchParams} />
      </Suspense>
    </>
  );
}

// TODO: 데이터를 연결하면 preview를 지우고 가짜 데이터 대신 조회한 값을 넘긴다.
// 화면 확인용 주소: /category/all, ?preview=sort, ?preview=search, ?preview=search-empty
async function CategoryContent({ params, searchParams }: CategoryPageProps) {
  const [{ slug }, { preview }] = await Promise.all([params, searchParams]);
  const category = MOCK_CATEGORIES.find((item) => item.slug === slug);

  if (!category) notFound();

  const isSearchEmpty = preview === 'search-empty';
  const isSearchOpen = preview === 'search' || isSearchEmpty;
  const initialPanel: CategoryPanel = isSearchOpen
    ? 'search'
    : preview === 'sort'
      ? 'sort'
      : 'none';

  return (
    <CategoryPostsModal
      category={category}
      posts={MOCK_CATEGORY_POSTS}
      currentPage={1}
      totalPages={MOCK_TOTAL_PAGES}
      initialPanel={initialPanel}
      search={{
        keyword: isSearchEmpty ? '존재하지않는키워드' : undefined,
        categoryFilters: SEARCH_CATEGORY_FILTERS,
        toolsByCategory: MOCK_TOOLS_BY_CATEGORY,
        recentKeywords: MOCK_RECENT_KEYWORDS,
        results: isSearchEmpty ? [] : MOCK_SEARCH_RESULTS,
      }}
    />
  );
}

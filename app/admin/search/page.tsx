import { Suspense } from 'react';

import { AdminSearch } from '@/components/admin/AdminSearch';
import { MOCK_SEARCH_QUERY, MOCK_SEARCH_RESULT } from '@/components/admin/mock-data';

type AdminSearchPageProps = {
  searchParams: Promise<{ q?: string; type?: string }>;
};

export default function AdminSearchPage({ searchParams }: AdminSearchPageProps) {
  return (
    <Suspense>
      <AdminSearchWithQuery searchParams={searchParams} />
    </Suspense>
  );
}

// 퍼블리싱 확인용: 박민호를 검색하면 가짜 결과가, 다른 검색어면 빈 화면이 보인다
async function AdminSearchWithQuery({ searchParams }: AdminSearchPageProps) {
  const { q = MOCK_SEARCH_QUERY, type } = await searchParams;

  return (
    <AdminSearch
      query={q}
      type={type === 'users' || type === 'posts' || type === 'comments' ? type : 'all'}
      result={q === MOCK_SEARCH_QUERY ? MOCK_SEARCH_RESULT : { users: [], posts: [], comments: [] }}
    />
  );
}

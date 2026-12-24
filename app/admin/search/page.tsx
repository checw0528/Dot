import { AdminGate } from '@/components/admin/AdminGate';
import { AdminListPage } from '@/components/admin/AdminListPage';
import { AdminLoadError } from '@/components/admin/AdminLoadError';
import { AdminSearch } from '@/components/admin/AdminSearch';
import { searchAdmin } from '@/components/admin/queries';
import { toPage, toSearchType } from '@/components/admin/search-params';
import { getTodayInKorea } from '@/components/schedule/calendar';
import { ROUTES } from '@/lib/routes';

import type { Metadata } from 'next';
import type { SearchResult } from '@/components/admin/types';

export const metadata: Metadata = {
  title: '관리자 통합 검색',
  description: '회원, 게시글, 댓글을 한 번에 검색해요.',
};

type AdminSearchPageProps = {
  searchParams: Promise<{ q?: string; type?: string; page?: string }>;
};

const EMPTY_RESULT: SearchResult = {
  counts: { all: 0, users: 0, posts: 0, comments: 0 },
  users: [],
  posts: [],
  comments: [],
};

export default function AdminSearchPage({ searchParams }: AdminSearchPageProps) {
  return (
    <AdminGate>
      <SearchWithQuery searchParams={searchParams} />
    </AdminGate>
  );
}

async function SearchWithQuery({ searchParams }: AdminSearchPageProps) {
  const params = await searchParams;
  const query = params.q?.trim() ?? '';
  const type = toSearchType(params.type);
  const page = toPage(params.page);
  const result = query ? await searchAdmin(query, type, page) : EMPTY_RESULT;
  if (!result) {
    return (
      <AdminListPage currentHref={ROUTES.adminSearch}>
        <AdminLoadError label="검색 결과 목록" />
      </AdminListPage>
    );
  }

  return (
    <AdminSearch query={query} type={type} page={page} result={result} today={getTodayInKorea()} />
  );
}

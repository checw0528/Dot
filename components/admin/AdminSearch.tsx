import Link from 'next/link';
import { clsx } from 'clsx';

import { ROUTES } from '@/lib/routes';

import { AdminPagination } from './AdminPagination';
import { CommentResults } from './CommentResults';
import { PostResults } from './PostResults';
import { SEARCH_PAGE_SIZE } from './queries';
import { SearchTips } from './SearchTips';
import { UserResults } from './UserResults';

import type { SearchResult, SearchType } from './types';

type AdminSearchProps = {
  query: string;
  type: SearchType;
  page: number;
  result: SearchResult;
  today: string;
};

export function AdminSearch({ query, type, page, result, today }: AdminSearchProps) {
  const { counts, users, posts, comments } = result;
  const tabs = [
    { type: 'all', label: '전체', count: counts.all },
    { type: 'users', label: '회원', count: counts.users },
    { type: 'posts', label: '게시글', count: counts.posts },
    { type: 'comments', label: '댓글', count: counts.comments },
  ];

  return (
    <main className="mx-auto flex w-full max-w-298.5 flex-col gap-5 px-(--page-padding-x) pt-(--space-md) pb-(--space-xl)">
      <header className="flex flex-wrap items-end justify-between gap-(--space-xs) border-b border-(--border-default) pb-(--space-sm)">
        <div className="flex flex-col gap-1">
          <h1 className="text-(length:--fs-h2) leading-9 font-medium wrap-anywhere">
            {query ? `"${query}" 통합 검색 결과` : '검색어를 입력해 주세요'}
          </h1>
          <p className="text-(length:--fs-body-sub) leading-5.5 text-(--text-sub)">
            회원 {counts.users}건 · 게시글 {counts.posts}건 · 댓글 {counts.comments}건 등 총{' '}
            {counts.all}건
            {counts.all > 0 ? '의 일치 항목을 찾았어요.' : ' - 일치하는 항목을 찾지 못했어요.'}
          </p>
        </div>
        <nav aria-label="검색 결과 분류" className="flex flex-wrap gap-1">
          {tabs.map((tab) => (
            <Link
              key={tab.type}
              href={{ pathname: ROUTES.adminSearch, query: { q: query, type: tab.type } }}
              aria-current={tab.type === type ? 'page' : undefined}
              className={clsx(
                'flex h-7.5 items-center rounded-lg border px-3 text-(length:--fs-caption) leading-4 font-medium',
                tab.type === type ? 'border-(--bg-sub) bg-(--bg-sub)' : 'border-(--border-default)',
              )}
            >
              {tab.label} ({tab.count})
            </Link>
          ))}
        </nav>
      </header>

      {counts.all === 0 && <SearchTips />}
      {users.length > 0 && <UserResults users={users} totalCount={counts.users} today={today} />}
      {posts.length > 0 && <PostResults posts={posts} totalCount={counts.posts} />}
      {comments.length > 0 && <CommentResults comments={comments} totalCount={counts.comments} />}

      {type === 'all' ? (
        Math.max(counts.users, counts.posts, counts.comments) > SEARCH_PAGE_SIZE && (
          <p className="text-center text-(length:--fs-body-sub) leading-5.5 text-(--text-sub)">
            종류마다 {SEARCH_PAGE_SIZE}건까지 보여드려요. 더 보려면 위에서 회원, 게시글, 댓글 중
            하나를 골라 주세요.
          </p>
        )
      ) : (
        <AdminPagination
          label="검색 결과 페이지"
          page={page}
          pageCount={Math.ceil(counts[type] / SEARCH_PAGE_SIZE)}
          getHref={(nextPage) =>
            `${ROUTES.adminSearch}?${new URLSearchParams({ q: query, type, page: String(nextPage) })}`
          }
        />
      )}
    </main>
  );
}

import Link from 'next/link';
import { clsx } from 'clsx';

import { ROUTES } from './admin-routes';
import { CommentResults } from './CommentResults';
import { PostResults } from './PostResults';
import { SearchTips } from './SearchTips';
import { UserResults } from './UserResults';

import type { SearchResult, SearchType } from './types';

type AdminSearchProps = {
  query: string;
  type: SearchType;
  result: SearchResult;
};

export function AdminSearch({ query, type, result }: AdminSearchProps) {
  const { users, posts, comments } = result;
  const totalCount = users.length + posts.length + comments.length;
  const tabs = [
    { type: 'all', label: '전체', count: totalCount },
    { type: 'users', label: '회원', count: users.length },
    { type: 'posts', label: '게시글', count: posts.length },
    { type: 'comments', label: '댓글', count: comments.length },
  ];

  return (
    <main className="mx-auto flex w-full max-w-298.5 flex-col gap-5 px-(--page-padding-x) pt-(--space-md) pb-(--space-xl)">
      <header className="flex flex-wrap items-end justify-between gap-(--space-xs) border-b border-(--border-default) pb-(--space-sm)">
        <div className="flex flex-col gap-1">
          <h1 className="text-(length:--fs-h2) leading-9 font-medium">
            &quot;{query}&quot; 통합 검색 결과
          </h1>
          <p className="text-(length:--fs-body-sub) leading-5.5 text-(--text-sub)">
            회원 {users.length}건 · 게시글 {posts.length}건 · 댓글 {comments.length}건 등 총{' '}
            {totalCount}건
            {totalCount > 0 ? '의 일치 항목을 찾았어요.' : ' - 일치하는 항목을 찾지 못했어요.'}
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

      {totalCount === 0 && <SearchTips />}
      {(type === 'all' || type === 'users') && users.length > 0 && <UserResults users={users} />}
      {(type === 'all' || type === 'posts') && posts.length > 0 && <PostResults posts={posts} />}
      {(type === 'all' || type === 'comments') && comments.length > 0 && (
        <CommentResults comments={comments} />
      )}
    </main>
  );
}

import Link from 'next/link';

import { ROUTES } from '@/lib/routes';

import { MyPostCard } from './MyPostCard';
import { Pagination } from './Pagination';

import type { MyPost, PagedItems } from './types';

type MyPostsProps = {
  posts: PagedItems<MyPost>;
  getHref: (page: number) => string;
};

export function MyPosts({ posts, getHref }: MyPostsProps) {
  const { items, page, pageCount } = posts;

  if (items.length === 0) {
    return (
      <div className="flex min-h-100 flex-col items-center justify-center gap-(--space-sm) text-center">
        <p className="text-(length:--fs-h3) leading-7 text-(--text-muted)">
          아직 게시한 글이 없어요
        </p>
        <Link
          href={ROUTES.postNew}
          className="flex h-10.5 items-center rounded-(--radius-sm) bg-(--point-purple-darkest) px-4.5 text-(length:--fs-body-sub) leading-5 font-bold text-(--text-inverse)"
        >
          포트폴리오 작성하기
        </Link>
      </div>
    );
  }

  return (
    <section aria-label="내 게시글">
      <ul className="post-grid gap-y-(--space-md)! max-md:grid-cols-2!">
        {items.map((post) => (
          <li key={post.id}>
            <MyPostCard post={post} />
          </li>
        ))}
      </ul>
      <Pagination label="내 게시글 페이지" page={page} pageCount={pageCount} getHref={getHref} />
    </section>
  );
}

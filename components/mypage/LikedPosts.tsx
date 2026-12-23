import Link from 'next/link';
import { clsx } from 'clsx';

import { ROUTES } from '@/lib/routes';

import { LikedPostCard } from './LikedPostCard';
import { Pagination } from './Pagination';

import type { LikedPost, PagedItems } from './types';

type LikedPostsProps = {
  likedPosts: PagedItems<LikedPost>;
  getHref: (page: number) => string;
  isTab?: boolean; // 활동 내역 탭에서는 탭 이름과 겹치는 제목과 윗줄을 숨긴다
};

export function LikedPosts({ likedPosts, getHref, isTab = false }: LikedPostsProps) {
  const { items: posts, page, pageCount } = likedPosts;

  return (
    <section
      className={clsx(
        'flex flex-col',
        !isTab && 'border-t border-(--border-default) pt-(--space-md)',
      )}
    >
      <h2
        className={
          isTab ? 'sr-only' : 'px-(--space-md) text-(length:--fs-h3) leading-7 font-medium'
        }
      >
        좋아요한 게시물
      </h2>

      {posts.length === 0 ? (
        <div className="flex min-h-150 flex-1 flex-col items-center justify-center gap-(--space-md) text-center">
          <p className="text-(length:--fs-h2) leading-9 text-(--text-muted)">
            아직 좋아요한 게시물이 없어요
          </p>
          <p className="text-(length:--fs-h3) leading-7">
            마음에 드는 포트폴리오에 하트를 누르면 여기에서 모아 볼 수 있어요.
          </p>
          <Link
            href={ROUTES.feed}
            className="mt-(--space-lg) flex h-10.5 items-center rounded-(--radius-sm) bg-(--point-purple-darkest) px-4.5 text-(length:--fs-body-sub) leading-5 font-bold text-(--text-inverse)"
          >
            포트폴리오 둘러보기
          </Link>
        </div>
      ) : (
        <>
          <ul className={clsx('post-grid max-md:grid-cols-2!', !isTab && 'mt-(--space-sm)')}>
            {posts.map((post) => (
              <li key={post.id}>
                <LikedPostCard post={post} />
              </li>
            ))}
          </ul>
          <Pagination
            label="좋아요한 게시물 페이지"
            page={page}
            pageCount={pageCount}
            getHref={getHref}
          />
        </>
      )}
    </section>
  );
}

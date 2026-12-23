import Link from 'next/link';
import { Heart } from 'lucide-react';

import { ROUTES } from './mypage-routes';
import { Pagination } from './Pagination';

import type { LikedPost, PagedItems } from './types';

type LikedPostsProps = {
  likedPosts: PagedItems<LikedPost>;
  getHref: (page: number) => string;
};

export function LikedPosts({ likedPosts, getHref }: LikedPostsProps) {
  const { items: posts, page, pageCount } = likedPosts;

  return (
    <section className="flex flex-col border-t border-(--border-default) pt-(--space-md)">
      <h2 className="px-(--space-md) text-(length:--fs-h3) leading-7 font-medium">
        좋아요 누른 게시물
      </h2>

      {posts.length === 0 ? (
        <div className="flex min-h-150 flex-1 flex-col items-center justify-center gap-(--space-md) text-center">
          <p className="text-(length:--fs-h2) leading-9 text-(--text-muted)">
            아직 좋아요 누른 게시물이 없어요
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
          <ul className="post-grid mt-(--space-sm) max-md:grid-cols-2!">
            {posts.map((post) => (
              <li key={post.id}>
                <Link
                  href={ROUTES.post(post.id)}
                  className="flex aspect-320/292 items-end justify-between bg-(--bg-sub) p-3.5 pb-5 text-(length:--fs-caption) leading-4 font-medium text-(--text-sub)"
                >
                  {post.authorNickname ? `@${post.authorNickname}` : '탈퇴한 사용자'}
                  <Heart
                    aria-label="좋아요 누름"
                    className="size-4.5 fill-(--point-error) text-(--point-error)"
                  />
                </Link>
              </li>
            ))}
          </ul>
          <Pagination
            label="좋아요 누른 게시물 페이지"
            page={page}
            pageCount={pageCount}
            getHref={getHref}
          />
        </>
      )}
    </section>
  );
}

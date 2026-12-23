import Image from 'next/image';
import Link from 'next/link';
import { LayoutGrid } from 'lucide-react';

import { LikeButton } from '@/components/like/LikeButton';
import { ROUTES } from '@/lib/routes';

import { CATEGORY_ICONS } from './category-icons';

import type { CategoryPost } from './types';

type CategoryPostCardProps = {
  post: CategoryPost;
  isLoggedIn: boolean;
};

export function CategoryPostCard({ post, isLoggedIn }: CategoryPostCardProps) {
  const Icon = CATEGORY_ICONS[post.categorySlug] ?? LayoutGrid;

  return (
    <article className="relative flex flex-col gap-1">
      <div className="relative grid aspect-4/3 place-items-center overflow-hidden rounded-(--radius-md) border border-(--point-purple) bg-(--bg-sub)">
        {post.imageId ? (
          <Image
            src={ROUTES.image(post.imageId)}
            alt=""
            fill
            sizes="(max-width: 1024px) 45vw, 280px"
            className="object-cover"
          />
        ) : (
          <Icon className="size-7" strokeWidth={2.25} aria-hidden />
        )}
      </div>
      <div className="flex items-center justify-between gap-(--space-xs)">
        <h3 className="min-w-0 truncate text-(length:--fs-body-sub) leading-5.5 tracking-tight">
          {/* 카드 어디를 눌러도 글로 이동한다. */}
          <Link href={ROUTES.post(post.id)} className="after:absolute after:inset-0">
            {post.title}
          </Link>
        </h3>
        <span className="type-caption ml-auto shrink-0 text-(--text-sub)">
          조회 {post.viewCount.toLocaleString('ko-KR')}
        </span>
        <LikeButton
          postId={post.id}
          isLiked={post.isLiked}
          likeCount={post.likeCount}
          isLoggedIn={isLoggedIn}
          className="type-caption relative z-1 shrink-0"
        />
      </div>
    </article>
  );
}

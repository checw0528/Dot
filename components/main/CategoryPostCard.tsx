import { Heart } from 'lucide-react';

import { CATEGORY_ICONS } from './category-icons';

import type { CategoryPost } from './types';

type CategoryPostCardProps = {
  post: CategoryPost;
};

// TODO: 좋아요 기능이 생기면 components/like/의 LikeButton으로 바꾼다.
export function CategoryPostCard({ post }: CategoryPostCardProps) {
  const Icon = CATEGORY_ICONS[post.categorySlug];

  return (
    <article className="flex flex-col gap-1">
      <div className="grid aspect-4/3 place-items-center rounded-(--radius-md) border border-(--point-purple) bg-(--bg-sub)">
        <Icon className="size-7" strokeWidth={2.25} aria-hidden />
      </div>
      <div className="flex items-center justify-between gap-(--space-xs)">
        <h3 className="truncate text-(length:--fs-body-sub) leading-5.5 tracking-tight">
          {post.title}
        </h3>
        <button
          type="button"
          aria-label="좋아요"
          aria-pressed={post.isLiked}
          className="grid size-5 shrink-0 cursor-pointer place-items-center"
        >
          <Heart className="size-5" fill={post.isLiked ? 'currentColor' : 'none'} aria-hidden />
        </button>
      </div>
    </article>
  );
}

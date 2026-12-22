import { Image as ImageIcon } from 'lucide-react';

import type { Category } from './types';

type FeaturedCategoryCardProps = {
  category: Category;
};

export function FeaturedCategoryCard({ category }: FeaturedCategoryCardProps) {
  return (
    <article className="flex h-102.5 w-full flex-col overflow-clip rounded-xs bg-(--bg-default)">
      <h2 className="flex h-11.25 shrink-0 items-center border-b border-(--border-default) px-(--space-sm) text-(length:--fs-body) leading-6 font-bold">
        {category.name}
      </h2>
      <div className="flex flex-1 flex-col items-center justify-center gap-(--space-xs) bg-(--bg-sub)">
        <ImageIcon className="size-7" aria-hidden />
        <p className="type-caption">대표 포트폴리오 미리보기 · {category.postCount}건</p>
      </div>
    </article>
  );
}

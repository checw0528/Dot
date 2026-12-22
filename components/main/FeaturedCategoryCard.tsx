import { Image as ImageIcon } from 'lucide-react';

import type { Category } from './types';

type FeaturedCategoryCardProps = {
  category: Category;
};

export function FeaturedCategoryCard({ category }: FeaturedCategoryCardProps) {
  return (
    <article className="order-first flex h-103 w-full max-w-92 flex-col overflow-clip rounded-xs border border-(--border-default) bg-(--bg-default) shadow-xl xl:absolute xl:top-19 xl:left-1/2 xl:-translate-x-1/2">
      <h2 className="border-b border-(--border-default) px-(--space-sm) py-2.5 text-(length:--fs-body) leading-6 font-bold">
        {category.name}
      </h2>
      <div className="flex flex-1 flex-col items-center justify-center gap-(--space-xs) bg-(--bg-sub)">
        <ImageIcon className="size-7" aria-hidden />
        <p className="type-caption">대표 포트폴리오 미리보기 · {category.postCount}건</p>
        {/* TODO: 대표 포트폴리오 이미지가 들어갈 자리 */}
        <div className="h-62.5 w-47.5 rounded-xs border border-(--border-default) bg-(--bg-sub) shadow-xl" />
      </div>
    </article>
  );
}

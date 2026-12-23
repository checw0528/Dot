import Image from 'next/image';
import { Image as ImageIcon } from 'lucide-react';

import { ROUTES } from '@/lib/routes';

import type { Category } from './types';

type FeaturedCategoryCardProps = {
  category: Category;
};

export function FeaturedCategoryCard({ category }: FeaturedCategoryCardProps) {
  const { name, postCount, preview } = category;
  const countLabel = postCount === null ? '' : ` · ${postCount.toLocaleString('ko-KR')}건`;

  return (
    <article className="flex h-102.5 w-full flex-col overflow-clip rounded-xs bg-(--bg-default)">
      <h2 className="flex h-11.25 shrink-0 items-center border-b border-(--border-default) px-(--space-sm) text-(length:--fs-body) leading-6 font-bold">
        {name}
      </h2>
      {preview?.imageId ? (
        <>
          <div className="relative flex-1 bg-(--bg-sub)">
            <Image
              src={ROUTES.image(preview.imageId)}
              alt=""
              fill
              sizes="368px"
              className="object-cover"
            />
          </div>
          <p className="type-caption flex shrink-0 justify-center px-(--space-sm) py-(--space-xs)">
            <span className="truncate">{preview.title}</span>
            <span className="shrink-0 whitespace-pre">{countLabel}</span>
          </p>
        </>
      ) : (
        <div className="flex flex-1 flex-col items-center justify-center gap-(--space-xs) bg-(--bg-sub)">
          <ImageIcon className="size-7" aria-hidden />
          <p className="type-caption">
            {preview?.title ?? '대표 포트폴리오 미리보기'}
            {countLabel}
          </p>
        </div>
      )}
    </article>
  );
}

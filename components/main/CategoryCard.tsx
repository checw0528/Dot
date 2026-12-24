import Image from 'next/image';
import { LayoutGrid } from 'lucide-react';

import { ROUTES } from '@/lib/routes';

import { CATEGORY_ICONS } from './category-icons';

import type { Category, CategorySlug } from './types';

type CategoryCardProps = {
  category: Category;
  onSelect: (slug: CategorySlug) => void;
};

export function CategoryCard({ category, onSelect }: CategoryCardProps) {
  const { slug, name, preview } = category;
  const Icon = CATEGORY_ICONS[slug] ?? LayoutGrid;

  const handleClick = () => onSelect(slug);

  return (
    <button
      type="button"
      onClick={handleClick}
      className="flex size-full cursor-pointer flex-col overflow-clip rounded-xs border border-(--border-default) bg-(--bg-sub) shadow-lg"
    >
      <span className="type-caption w-full shrink-0 truncate border-b border-(--border-default) bg-(--bg-default) px-(--space-xs) py-1.5 text-left">
        {name}
      </span>
      <span className="relative grid w-full flex-1 place-items-center">
        {preview?.imageId ? (
          <Image
            src={ROUTES.image(preview.imageId)}
            alt=""
            fill
            sizes="(min-width: 768px) 20vw, 50vw"
            className="object-cover"
          />
        ) : (
          <Icon className="size-5" aria-hidden />
        )}
      </span>
    </button>
  );
}

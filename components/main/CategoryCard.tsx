import { LayoutGrid } from 'lucide-react';

import { CATEGORY_ICONS } from './category-icons';

import type { Category, CategorySlug } from './types';

type CategoryCardProps = {
  category: Category;
  onSelect: (slug: CategorySlug) => void;
};

export function CategoryCard({ category, onSelect }: CategoryCardProps) {
  const Icon = CATEGORY_ICONS[category.slug] ?? LayoutGrid;

  const handleClick = () => onSelect(category.slug);

  return (
    <button
      type="button"
      onClick={handleClick}
      className="flex size-full cursor-pointer flex-col items-center justify-center gap-(--space-xs) rounded-xs border border-(--border-default) bg-(--bg-sub) shadow-lg"
    >
      <Icon className="size-5" aria-hidden />
      <span className="type-caption">{category.name}</span>
    </button>
  );
}

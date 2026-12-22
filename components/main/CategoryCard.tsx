import type { LucideIcon } from 'lucide-react';
import type { Category, CategorySlug } from './types';

type CategoryCardProps = {
  category: Category;
  icon: LucideIcon;
  onSelect: (slug: CategorySlug) => void;
};

export function CategoryCard({ category, icon: Icon, onSelect }: CategoryCardProps) {
  const handleClick = () => onSelect(category.slug);

  return (
    <button
      type="button"
      onClick={handleClick}
      className="flex size-full cursor-pointer flex-col items-center justify-center gap-1.5 rounded-xs border border-(--border-default) bg-(--bg-sub) shadow-lg"
    >
      <Icon className="size-5" aria-hidden />
      <span className="type-caption">{category.name}</span>
    </button>
  );
}

'use client';

import { useState } from 'react';
import Link from 'next/link';

import { getCategoryHref } from './category-query';
import { CategoryCard } from './CategoryCard';
import { FeaturedCategoryCard } from './FeaturedCategoryCard';

import type { Category, CategorySlug } from './types';

type CategoryGridProps = {
  categories: Category[];
};

export function CategoryGrid({ categories }: CategoryGridProps) {
  const [selectedSlug, setSelectedSlug] = useState<CategorySlug>('all');

  const selectedCategory = categories.find((category) => category.slug === selectedSlug);
  const otherCategories = categories.filter((category) => category.slug !== selectedSlug);

  if (!selectedCategory) return null;

  return (
    <div className="flex flex-col items-center gap-(--space-md) lg:hidden">
      <Link
        href={getCategoryHref(selectedCategory.slug)}
        className="block w-full max-w-92 border border-(--border-default) shadow-xl"
      >
        <FeaturedCategoryCard category={selectedCategory} />
      </Link>
      <ul className="grid w-full grid-cols-2 gap-(--space-sm) md:grid-cols-5">
        {otherCategories.map((category) => (
          <li key={category.slug} className="h-44">
            <CategoryCard category={category} onSelect={setSelectedSlug} />
          </li>
        ))}
      </ul>
    </div>
  );
}

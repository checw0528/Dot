'use client';

import { useState } from 'react';
import { Building2, Clapperboard, Laptop, Palette, PanelsTopLeft } from 'lucide-react';

import { CategoryCard } from './CategoryCard';
import { FeaturedCategoryCard } from './FeaturedCategoryCard';

import type { LucideIcon } from 'lucide-react';
import type { Category, CategorySlug } from './types';

type CardSlot = {
  slug: CategorySlug;
  icon: LucideIcon;
  positionClass: string;
};

// 가운데 카드를 둘러싼 자리. xl(1280px)보다 좁으면 격자로 놓인다.
const CARD_SLOTS: CardSlot[] = [
  {
    slug: 'web-design',
    icon: PanelsTopLeft,
    positionClass: 'h-24 xl:absolute xl:top-8 xl:left-42.25 xl:h-43.5 xl:w-33.25',
  },
  {
    slug: 'it',
    icon: Laptop,
    positionClass: 'h-24 xl:absolute xl:top-0.5 xl:left-1/2 xl:h-24 xl:w-34 xl:-translate-x-1/2',
  },
  {
    slug: 'architecture',
    icon: Building2,
    positionClass: 'h-24 xl:absolute xl:top-9 xl:right-42.25 xl:h-41.5 xl:w-33.25',
  },
  {
    slug: 'visual-editing',
    icon: Palette,
    positionClass: 'h-24 xl:absolute xl:top-42.25 xl:left-21 xl:h-62.75 xl:w-47.5',
  },
  {
    slug: 'motion-graphics',
    icon: Clapperboard,
    positionClass: 'h-24 xl:absolute xl:top-43.75 xl:right-21 xl:h-59.5 xl:w-47.5',
  },
];

type CategoryShowcaseProps = {
  categories: Category[];
};

export function CategoryShowcase({ categories }: CategoryShowcaseProps) {
  const [selectedSlug, setSelectedSlug] = useState<CategorySlug>('all');

  const selectedCategory = categories.find((category) => category.slug === selectedSlug);

  if (!selectedCategory) return null;

  return (
    <section
      aria-label="카테고리별 포트폴리오"
      className="mt-(--space-md) flex w-full max-w-285 flex-col items-center gap-(--space-md) xl:relative xl:block xl:h-122.5"
    >
      <ul className="grid w-full grid-cols-2 gap-(--space-sm) md:grid-cols-5 xl:block">
        {CARD_SLOTS.map((slot) => {
          // 선택한 카테고리는 가운데로 가고, 그 자리에는 ALL이 들어간다.
          const slugInSlot = slot.slug === selectedSlug ? 'all' : slot.slug;
          const category = categories.find(({ slug }) => slug === slugInSlot);

          if (!category) return null;

          return (
            <li key={slot.slug} className={slot.positionClass}>
              <CategoryCard category={category} icon={slot.icon} onSelect={setSelectedSlug} />
            </li>
          );
        })}
      </ul>
      <FeaturedCategoryCard category={selectedCategory} />
    </section>
  );
}

import { CategoryGrid } from './CategoryGrid';
import { CategoryOrbit } from './CategoryOrbit';

import type { Category } from './types';

type CategoryShowcaseProps = {
  categories: Category[];
};

// 넓은 화면(1024px 이상)에서는 카드가 돌고, 좁은 화면에서는 격자로 보인다.
export function CategoryShowcase({ categories }: CategoryShowcaseProps) {
  return (
    <section aria-label="카테고리별 포트폴리오" className="mt-(--space-md) w-full">
      <CategoryOrbit categories={categories} />
      <CategoryGrid categories={categories} />
    </section>
  );
}

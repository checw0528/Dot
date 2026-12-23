import { useEffect, useRef } from 'react';
import { LayoutGrid } from 'lucide-react';

import { CATEGORY_ICONS } from './category-icons';
import { FeaturedCategoryCard } from './FeaturedCategoryCard';
import { getOrbitStyles, ORBIT_KEYFRAMES } from './orbit-keyframes';

import type { Category, CategorySlug } from './types';

type OrbitCardProps = {
  category: Category;
  initialPhase: number;
  durationMs: number;
  onSelect: (card: HTMLLIElement, slug: CategorySlug) => void;
};

export function OrbitCard({ category, initialPhase, durationMs, onSelect }: OrbitCardProps) {
  const positionRef = useRef<HTMLLIElement>(null);
  const sizeRef = useRef<HTMLDivElement>(null);
  const previewRef = useRef<HTMLDivElement>(null);
  const labelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const animations = [
      positionRef.current?.animate(ORBIT_KEYFRAMES.position, {
        duration: durationMs,
        iterations: Infinity,
      }),
      sizeRef.current?.animate(ORBIT_KEYFRAMES.size, {
        duration: durationMs,
        iterations: Infinity,
      }),
      previewRef.current?.animate(ORBIT_KEYFRAMES.preview, {
        duration: durationMs,
        iterations: Infinity,
      }),
      labelRef.current?.animate(ORBIT_KEYFRAMES.label, {
        duration: durationMs,
        iterations: Infinity,
      }),
    ];

    animations.forEach((animation) => {
      if (!animation) return;
      // 한 바퀴 뒤에서 시작해야 카드를 골라 되감을 때도 0보다 작아지지 않는다.
      animation.currentTime = (1 + initialPhase) * durationMs;
    });

    return () => animations.forEach((animation) => animation?.cancel());
  }, [durationMs, initialPhase]);

  const handleClick = () => {
    if (positionRef.current) onSelect(positionRef.current, category.slug);
  };

  const Icon = CATEGORY_ICONS[category.slug] ?? LayoutGrid;
  const initialStyles = getOrbitStyles(initialPhase);

  return (
    <li ref={positionRef} style={initialStyles.position} className="absolute top-0 left-1/2">
      <div
        ref={sizeRef}
        style={initialStyles.size}
        className="absolute -top-51.5 -left-46 h-103 w-92 rounded-xs border border-(--border-default) bg-(--bg-sub) shadow-xl"
      >
        <div ref={previewRef} style={initialStyles.preview} aria-hidden>
          <FeaturedCategoryCard category={category} />
        </div>
        <button
          type="button"
          onClick={handleClick}
          aria-label={category.name}
          className="absolute inset-0 cursor-pointer"
        />
      </div>
      <div
        ref={labelRef}
        style={initialStyles.label}
        aria-hidden
        className="pointer-events-none absolute flex -translate-1/2 flex-col items-center gap-(--space-xs) whitespace-nowrap"
      >
        <Icon className="size-5" />
        <span className="type-caption">{category.name}</span>
      </div>
    </li>
  );
}

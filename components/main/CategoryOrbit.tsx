'use client';

import { useEffect, useRef, useTransition } from 'react';
import { useRouter } from 'next/navigation';

import { getCategoryHref } from './category-query';
import { OrbitCard } from './OrbitCard';

import type { Category, CategorySlug } from './types';

// 한 바퀴 도는 시간. 숫자를 키우면 더 천천히 돈다.
const ORBIT_DURATION_MS = 60_000;
const SELECT_DURATION_MS = 900;
// 맨 앞에서 이만큼 안쪽이면 앞에 있는 카드로 본다. 미리보기가 보이는 범위와 비슷하다.
const FRONT_PHASE_RANGE = 0.08;

type CategoryOrbitProps = {
  categories: Category[];
};

export function CategoryOrbit({ categories }: CategoryOrbitProps) {
  const router = useRouter();
  const [isPending, startTransition] = useTransition();
  const listRef = useRef<HTMLUListElement>(null);
  const frameIdRef = useRef(0);

  useEffect(() => () => cancelAnimationFrame(frameIdRef.current), []);

  // 맨 앞 카드를 누르면 목록을 연다.
  // 다른 카드는 가까운 방향으로 돌아 맨 앞에 오게 하고, 그 뒤에는 다시 천천히 돈다.
  const handleSelect = (card: HTMLLIElement, slug: CategorySlug) => {
    const animations = listRef.current?.getAnimations({ subtree: true }) ?? [];
    const cardTime = Number(card.getAnimations()[0]?.currentTime ?? 0);
    const phase = (cardTime / ORBIT_DURATION_MS) % 1;
    if (Math.min(phase, 1 - phase) < FRONT_PHASE_RANGE) {
      startTransition(() => router.push(getCategoryHref(slug)));
      return;
    }

    const distance = (phase > 0.5 ? 1 - phase : -phase) * ORBIT_DURATION_MS;
    const isMotionReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const startedAt = performance.now();
    let movedRatio = 0;

    const moveCards = (now: number) => {
      const progress = isMotionReduced
        ? 1
        : Math.min(1, Math.max(0, (now - startedAt) / SELECT_DURATION_MS));
      const easedRatio = progress * progress * (3 - 2 * progress);

      animations.forEach((animation) => {
        animation.currentTime =
          Number(animation.currentTime) + distance * (easedRatio - movedRatio);
      });
      movedRatio = easedRatio;

      if (progress < 1) frameIdRef.current = requestAnimationFrame(moveCards);
    };

    cancelAnimationFrame(frameIdRef.current);
    frameIdRef.current = requestAnimationFrame(moveCards);
  };

  return (
    <ul
      ref={listRef}
      aria-busy={isPending}
      className="relative isolate hidden h-122.5 w-full aria-busy:**:cursor-progress lg:block"
    >
      {categories.map((category, index) => (
        <OrbitCard
          key={category.slug}
          category={category}
          initialPhase={index / categories.length}
          durationMs={ORBIT_DURATION_MS}
          onSelect={handleSelect}
        />
      ))}
    </ul>
  );
}

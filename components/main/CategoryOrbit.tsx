'use client';

import { useEffect, useRef } from 'react';

import { OrbitCard } from './OrbitCard';

import type { Category } from './types';

// 한 바퀴 도는 시간. 숫자를 키우면 더 천천히 돈다.
const ORBIT_DURATION_MS = 60_000;
const SELECT_DURATION_MS = 900;

type CategoryOrbitProps = {
  categories: Category[];
};

export function CategoryOrbit({ categories }: CategoryOrbitProps) {
  const listRef = useRef<HTMLUListElement>(null);
  const frameIdRef = useRef(0);

  useEffect(() => () => cancelAnimationFrame(frameIdRef.current), []);

  // 누른 카드가 가까운 방향으로 돌아 맨 앞에 오게 한다. 그 뒤에는 다시 천천히 돈다.
  const handleSelect = (card: HTMLLIElement) => {
    const animations = listRef.current?.getAnimations({ subtree: true }) ?? [];
    const cardTime = Number(card.getAnimations()[0]?.currentTime ?? 0);
    const phase = (cardTime / ORBIT_DURATION_MS) % 1;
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
    <ul ref={listRef} className="relative isolate hidden h-122.5 w-full lg:block">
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

'use client';

import { useRef, useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

import { PeriodStatsPanel } from './PeriodStatsPanel';

import type { TouchEvent } from 'react';
import type { PeriodStats } from './types';

type StatsSliderProps = {
  before: PeriodStats;
  after: PeriodStats;
  growthLabel: string;
};

const SWIPE_DISTANCE = 50;
const ARROW_CLASS =
  'grid size-7 cursor-pointer place-items-center rounded-full border border-(--border-default) disabled:cursor-default disabled:opacity-30';

type Slide = 'before' | 'after';

// 보고 있는 기간은 선명하게, 다른 기간은 흐리게 보여준다. 처음에는 After를 본다.
export function StatsSlider({ before, after, growthLabel }: StatsSliderProps) {
  const [slide, setSlide] = useState<Slide>('after');
  const touchStartRef = useRef<{ x: number; y: number } | null>(null);
  // Before와 After 막대를 같은 눈금으로 비교할 수 있게 최댓값을 함께 쓴다.
  const maxCount = Math.max(
    1,
    ...[...before.monthlyCounts, ...after.monthlyCounts].map(({ count }) => count),
  );

  const handleTouchStart = ({ touches }: TouchEvent) => {
    touchStartRef.current = { x: touches[0].clientX, y: touches[0].clientY };
  };
  // 세로로 화면을 내릴 때는 넘기지 않고, 가로로 밀었을 때만 넘긴다.
  const handleTouchEnd = ({ changedTouches }: TouchEvent) => {
    const start = touchStartRef.current;
    if (!start) return;
    const moveX = changedTouches[0].clientX - start.x;
    const moveY = changedTouches[0].clientY - start.y;
    if (Math.abs(moveX) > SWIPE_DISTANCE && Math.abs(moveX) > Math.abs(moveY)) {
      setSlide(moveX < 0 ? 'after' : 'before');
    }
  };

  return (
    <div
      role="group"
      aria-label="Before와 After 통계 비교"
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
    >
      <div className="mt-(--space-xs) flex items-center justify-center gap-(--space-xs)">
        <button
          type="button"
          onClick={() => setSlide('before')}
          disabled={slide === 'before'}
          aria-label="Before 보기"
          className={ARROW_CLASS}
        >
          <ChevronLeft className="size-3.5" aria-hidden />
        </button>
        <p aria-live="polite" className="type-caption w-14 text-center">
          {slide === 'before' ? 'BEFORE' : 'AFTER'}
        </p>
        <button
          type="button"
          onClick={() => setSlide('after')}
          disabled={slide === 'after'}
          aria-label="After 보기"
          className={ARROW_CLASS}
        >
          <ChevronRight className="size-3.5" aria-hidden />
        </button>
      </div>

      <div className="mt-(--space-xs) grid gap-(--space-md) lg:grid-cols-2 lg:gap-0 lg:divide-x lg:divide-(--text-sub)">
        <PeriodStatsPanel
          label="BEFORE"
          stats={before}
          maxCount={maxCount}
          badge="기준 시점"
          isDimmed={slide !== 'before'}
        />
        <PeriodStatsPanel
          label="AFTER"
          stats={after}
          maxCount={maxCount}
          badge={growthLabel}
          isHighlighted
          isDimmed={slide !== 'after'}
        />
      </div>
    </div>
  );
}

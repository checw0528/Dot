'use client';

import { useState } from 'react';

import { formatRange } from '@/components/growth/growth-dates';
import {
  getTimelinePeriod,
  parseGrowthQuery,
  TIMELINE_RANGES,
} from '@/components/growth/growth-query';
import { getPostsInRange } from '@/components/growth/growth-stats';
import { PeriodPicker } from '@/components/growth/PeriodPicker';
import { TimelineChart } from '@/components/growth/TimelineChart';

import type { GrowthPost } from '@/components/growth/types';

type TimelineSectionProps = {
  posts: GrowthPost[]; // 오래된 글부터
  today: string;
};

const RANGE_CLASS =
  'h-6.5 cursor-pointer rounded-(--radius-pill) border border-(--border-default) bg-(--bg-sub) px-2.5 aria-pressed:border-(--button-primary) aria-pressed:bg-(--button-primary) aria-pressed:text-(--text-inverse)';

export function TimelineSection({ posts, today }: TimelineSectionProps) {
  const [query, setQuery] = useState(() => parseGrowthQuery({})); // 처음에는 최근 6개월
  const period = getTimelinePeriod(query, today);
  const periodPosts = getPostsInRange(posts, period);

  return (
    <section className="relative flex flex-col gap-1 text-(length:--fs-caption) leading-4 font-medium">
      <header className="flex flex-wrap items-center justify-between gap-(--space-xs)">
        <div className="flex flex-wrap items-center gap-(--space-xs)">
          <h2 className="text-(length:--fs-h3) leading-7">활동 타임라인</h2>
          <p className="rounded-sm border border-(--point-purple) bg-(--bg-sub) px-(--space-xs) py-0.5">
            기간: {formatRange(period)}
          </p>
        </div>
        <p className="text-(--text-sub)">오래된 순 · {periodPosts.length}개 마일스톤</p>
      </header>

      <div className="flex flex-col gap-(--space-xs) rounded-(--radius-md) border border-(--border-default) p-(--space-sm)">
        <div className="flex flex-wrap gap-1.5">
          {TIMELINE_RANGES.map(({ key, label }) => (
            <button
              key={key}
              type="button"
              aria-pressed={key === query.range}
              onClick={() => setQuery({ ...query, range: key, customPeriod: null })}
              className={RANGE_CLASS}
            >
              {label}
            </button>
          ))}
          <PeriodPicker
            title="기간 직접 선택"
            triggerLabel="타임라인 기간 직접 선택"
            triggerClassName={
              query.range === 'custom'
                ? `${RANGE_CLASS} border-(--button-primary)! bg-(--button-primary)! text-(--text-inverse)`
                : RANGE_CLASS
            }
            period={period}
            today={today}
            onApply={(customPeriod) => setQuery({ ...query, range: 'custom', customPeriod })}
          >
            직접 선택
          </PeriodPicker>
        </div>

        {periodPosts.length === 0 ? (
          <p className="py-(--space-xl) text-center text-(length:--fs-body-sub) leading-5.5 text-(--text-sub)">
            이 기간에 게시한 글이 없어요.
          </p>
        ) : (
          <TimelineChart posts={periodPosts} period={period} />
        )}

        <footer className="flex flex-wrap items-center justify-between gap-(--space-xs) border-t border-(--border-default) pt-(--space-xs) text-(--text-sub)">
          <ul className="flex gap-(--space-sm)">
            <li className="flex items-center gap-1 before:size-2 before:rounded-full before:bg-(--button-primary)">
              공개
            </li>
            <li className="flex items-center gap-1 before:size-2 before:rounded-full before:bg-(--point-purple)">
              비공개
            </li>
          </ul>
          <p>게시한 글 기준 (임시저장 제외) · 좌우로 스크롤해서 볼 수 있어요</p>
        </footer>
      </div>
    </section>
  );
}

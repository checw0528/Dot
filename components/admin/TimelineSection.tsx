'use client';

import { useState } from 'react';

import { getMovedMonthKey, RECENT_MONTHS, toDotDate } from './growth';
import { MilestoneItem } from './MilestoneItem';

import type { GrowthPost } from './types';

type TimelineSectionProps = {
  posts: GrowthPost[]; // 오래된 글부터
  today: string;
};

const PAGE_SIZE = 6;
const RECENT = 'recent';

const PAGE_BUTTON_CLASS =
  'cursor-pointer rounded-sm border border-(--border-default) px-(--space-xs) py-0.5 disabled:cursor-default disabled:opacity-40';

export function TimelineSection({ posts, today }: TimelineSectionProps) {
  const [selectedPeriod, setSelectedPeriod] = useState(RECENT); // 'recent' 또는 연도
  const [page, setPage] = useState(1);

  const thisMonth = today.slice(0, 7);
  const recentStart = getMovedMonthKey(thisMonth, 1 - RECENT_MONTHS);
  const years = [...new Set(posts.map(({ date }) => date.slice(0, 4)))].reverse();
  const periods = [
    { value: RECENT, label: `최근 ${RECENT_MONTHS}개월 (기본)` },
    ...years.map((year) => ({ value: year, label: `${year}년 전체` })),
  ];

  const isRecent = selectedPeriod === RECENT;
  const periodPosts = posts.filter(({ date }) =>
    isRecent ? date.slice(0, 7) >= recentStart && date <= today : date.startsWith(selectedPeriod),
  );
  const pageCount = Math.max(Math.ceil(periodPosts.length / PAGE_SIZE), 1);
  const currentPage = Math.min(page, pageCount); // 글이 줄어 없는 페이지가 되면 마지막 페이지
  const pagePosts = periodPosts.slice((currentPage - 1) * PAGE_SIZE, currentPage * PAGE_SIZE);

  const handlePeriodSelect = (period: string) => {
    setSelectedPeriod(period);
    setPage(1);
  };

  return (
    <section className="flex flex-col gap-1 text-(length:--fs-caption) leading-4 font-medium">
      <header className="flex flex-wrap items-center justify-between gap-(--space-xs)">
        <div className="flex flex-wrap items-center gap-(--space-xs)">
          <h2 className="text-(length:--fs-h3) leading-7">활동 타임라인</h2>
          <p className="rounded-sm border border-(--point-purple) bg-(--bg-sub) px-(--space-xs) py-0.5">
            기간:{' '}
            {isRecent
              ? `${toDotDate(recentStart)} ~ ${toDotDate(thisMonth)}`
              : `${selectedPeriod}.01 ~ ${selectedPeriod}.12`}
          </p>
        </div>
        <p className="text-(--text-sub)">오래된 순 · {periodPosts.length}개 마일스톤</p>
      </header>

      <div className="flex flex-col gap-(--space-xs) rounded-(--radius-md) border border-(--border-default) p-(--space-sm)">
        <div className="flex flex-wrap gap-1.5">
          {periods.map(({ value, label }) => (
            <button
              key={value}
              type="button"
              aria-pressed={value === selectedPeriod}
              onClick={() => handlePeriodSelect(value)}
              className="h-6.5 cursor-pointer rounded-(--radius-pill) border border-(--border-default) bg-(--bg-sub) px-2.5 aria-pressed:border-(--button-primary) aria-pressed:bg-(--button-primary) aria-pressed:text-(--text-inverse)"
            >
              {label}
            </button>
          ))}
        </div>

        {pagePosts.length === 0 ? (
          <p className="py-(--space-xl) text-center text-(length:--fs-body-sub) leading-5.5 text-(--text-sub)">
            이 기간에는 작업물이 없어요.
          </p>
        ) : (
          <ol className="grid gap-(--space-xs) py-(--space-sm) sm:grid-cols-2 xl:grid-cols-6 xl:gap-0 xl:pt-17 xl:pb-13">
            {pagePosts.map((post, i) => {
              const month = post.date.slice(0, 7);
              const isNewMonth = month !== pagePosts[i - 1]?.date.slice(0, 7);
              return (
                <MilestoneItem
                  key={post.id}
                  post={post}
                  isAbove={i % 2 === 0}
                  monthLabel={isNewMonth ? `${Number(month.slice(5))}월` : undefined}
                />
              );
            })}
          </ol>
        )}

        <footer className="flex flex-wrap items-center justify-between gap-(--space-xs) border-t border-(--border-default) pt-(--space-xs)">
          <p className="text-(--text-muted)">발행한 게시글 기준 (임시저장 제외)</p>
          <div className="flex items-center gap-(--space-xs)">
            <button
              type="button"
              disabled={currentPage === 1}
              onClick={() => setPage(currentPage - 1)}
              className={PAGE_BUTTON_CLASS}
            >
              이전
            </button>
            <p className="text-(--text-muted)">
              현재 페이지 {currentPage}/{pageCount}
            </p>
            <button
              type="button"
              disabled={currentPage === pageCount}
              onClick={() => setPage(currentPage + 1)}
              className={PAGE_BUTTON_CLASS}
            >
              다음
            </button>
          </div>
        </footer>
      </div>
    </section>
  );
}

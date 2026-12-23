import Link from 'next/link';
import { ArrowLeft, ArrowRight } from 'lucide-react';

import { formatDots } from './growth-dates';
import { getGrowthHref, TIMELINE_RANGES } from './growth-query';
import { GrowthBadge } from './GrowthBadge';
import { TimelineEventItem } from './TimelineEventItem';
import { TimelinePeriodPicker } from './TimelinePeriodPicker';

import type { GrowthQuery } from './growth-query';
import type { DateRange, GrowthPost } from './types';

type TimelineSectionProps = {
  posts: GrowthPost[];
  workTypes: string[];
  period: DateRange;
  query: GrowthQuery;
  today: string;
};

export function TimelineSection({ posts, workTypes, period, query, today }: TimelineSectionProps) {
  const hasPosts = posts.length > 0;
  const selectedRange = TIMELINE_RANGES.find(({ key }) => key === query.range);
  const rangeLabel = selectedRange?.label.replace(' (기본)', '') ?? '기간 맞춤설정';

  return (
    <section aria-labelledby="timeline-title" className="relative mt-(--space-lg)">
      <div className="flex flex-wrap items-center justify-between gap-(--space-xs) pb-1.5">
        <div className="flex flex-wrap items-center gap-(--space-xs)">
          <h2
            id="timeline-title"
            className="text-(length:--fs-h3) leading-7 font-medium tracking-tight"
          >
            활동 타임라인
          </h2>
          <TimelinePeriodPicker period={period} query={query} today={today}>
            <GrowthBadge tone="outline">
              기간: {formatDots(period.startDate.slice(0, 7))} ~{' '}
              {formatDots(period.endDate.slice(0, 7))}
            </GrowthBadge>
          </TimelinePeriodPicker>
        </div>
        <p className="type-caption text-(--text-sub)">
          {rangeLabel} · {posts.length}개 마일스톤
        </p>
      </div>

      <div className="flex min-h-112.5 flex-col rounded-(--radius-md) border border-(--border-default) p-(--space-sm)">
        <div className="flex flex-wrap items-center justify-between gap-(--space-xs)">
          <ul className="flex flex-wrap gap-1.5">
            {TIMELINE_RANGES.map(({ key, label }) => (
              <li key={key} className="flex">
                <Link
                  href={getGrowthHref({ ...query, range: key, customPeriod: null })}
                  scroll={false}
                  aria-current={key === query.range ? 'true' : undefined}
                  className="type-caption flex h-6.5 items-center rounded-full border border-(--border-default) bg-(--bg-sub) px-2.5 aria-[current=true]:border-(--button-primary) aria-[current=true]:bg-(--button-primary) aria-[current=true]:text-(--text-inverse)"
                >
                  {label}
                </Link>
              </li>
            ))}
          </ul>
          <p className="type-caption text-(--text-sub)">타임라인 보기 · 날짜별 정렬 · 기간 설정</p>
        </div>

        {hasPosts ? (
          // 카드에 마우스를 올리면 나오는 설명이 잘리지 않도록 위쪽 여백을 둔다.
          <ol
            aria-label="활동 목록"
            tabIndex={0}
            className="my-auto flex overflow-x-auto pt-(--space-lg) pb-(--space-xs)"
          >
            {posts.map((post) => (
              <TimelineEventItem key={post.id} post={post} />
            ))}
          </ol>
        ) : (
          <p className="my-auto text-center text-(length:--fs-h2) leading-9 font-medium tracking-tight">
            이 기간에 게시한 글이 없어요.
          </p>
        )}

        <div className="type-caption flex flex-wrap items-center justify-between gap-(--space-xs) border-t border-(--border-default) pt-1.5">
          <ul className="flex flex-wrap items-center gap-(--space-sm)">
            <li className="flex items-center gap-1 before:size-2 before:rounded-full before:bg-(--button-primary)">
              공개
            </li>
            <li className="flex items-center gap-1 before:size-2 before:rounded-full before:bg-(--point-purple)">
              비공개
            </li>
            <li>{workTypes.join(' · ')}</li>
          </ul>
          {hasPosts && (
            <p className="flex items-center gap-1 text-(--text-sub)">
              <ArrowLeft className="size-3" aria-hidden />
              좌우로 스크롤하여 더 많은 활동을 확인하세요
              <ArrowRight className="size-3" aria-hidden />
            </p>
          )}
        </div>
      </div>
    </section>
  );
}

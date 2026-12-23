import { ArrowLeft, ArrowRight } from 'lucide-react';

import { GrowthBadge } from './GrowthBadge';
import { PeriodPicker } from './PeriodPicker';
import { TimelineEventItem } from './TimelineEventItem';
import { WORK_TYPE_LABELS } from './work-types';

import type { DateRange, TimelineEvent } from './types';

const TIMELINE_RANGES = ['최근 6개월 (기본)', '올해 전체', '작년~올해'] as const;

type TimelineSectionProps = {
  events: TimelineEvent[];
  calendarMonth: string;
  selectedPeriod: DateRange;
  isPeriodDialogOpen: boolean;
};

// TODO: 기간 버튼을 연결하면 ?range= 쿼리를 바꾸는 링크로 바꾼다.
export function TimelineSection({
  events,
  calendarMonth,
  selectedPeriod,
  isPeriodDialogOpen,
}: TimelineSectionProps) {
  const hasEvents = events.length > 0;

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
          <PeriodPicker
            title="기간 맞춤설정"
            triggerLabel="타임라인 기간 설정"
            triggerClassName="block cursor-pointer"
            calendarMonth={calendarMonth}
            selectedPeriod={selectedPeriod}
            isInitiallyOpen={isPeriodDialogOpen}
          >
            <GrowthBadge tone="outline">기간: 2026.07 ~ 2026.12</GrowthBadge>
          </PeriodPicker>
        </div>
        <p className="type-caption text-(--text-sub)">
          순서: 최근 6개월 · {events.length}개 마일스톤
        </p>
      </div>

      <div className="flex min-h-112.5 flex-col rounded-(--radius-md) border border-(--border-default) p-(--space-sm)">
        <div className="flex flex-wrap items-center justify-between gap-(--space-xs)">
          <ul className="flex flex-wrap gap-1.5">
            {TIMELINE_RANGES.map((range, index) => (
              <li key={range} className="flex">
                <button
                  type="button"
                  aria-pressed={index === 0}
                  className="type-caption h-6.5 cursor-pointer rounded-full border border-(--border-default) bg-(--bg-sub) px-2.5 aria-pressed:border-(--button-primary) aria-pressed:bg-(--button-primary) aria-pressed:text-(--text-inverse)"
                >
                  {range}
                </button>
              </li>
            ))}
          </ul>
          <p className="type-caption text-(--text-sub)">타임라인 보기 · 날짜별 정렬 · 기간 설정</p>
        </div>

        {hasEvents ? (
          // 카드에 마우스를 올리면 나오는 설명이 잘리지 않도록 위쪽 여백을 둔다.
          <ol
            aria-label="활동 목록"
            tabIndex={0}
            className="my-auto flex overflow-x-auto pt-(--space-lg) pb-(--space-xs)"
          >
            {events.map((event) => (
              <TimelineEventItem key={event.id} event={event} />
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
            <li>
              {WORK_TYPE_LABELS.portfolio} · {WORK_TYPE_LABELS.project} ·{' '}
              {WORK_TYPE_LABELS.activity}
            </li>
          </ul>
          {hasEvents && (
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

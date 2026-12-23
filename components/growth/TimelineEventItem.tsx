import Link from 'next/link';

import { ROUTES } from '@/lib/routes';

import { formatDots } from './growth-dates';
import { AXIS_HEIGHT, CARD_HEIGHT, CARD_WIDTH, getLevelOffset } from './timeline-layout';

import type { TimelineItem } from './timeline-layout';

const DOT_CENTER = 15; // 축 영역 위쪽에서 기간 막대 가운데까지의 거리

type TimelineEventItemProps = {
  item: TimelineItem;
  axisTop: number;
};

export function TimelineEventItem({ item, axisTop }: TimelineEventItemProps) {
  const { post, x, left, isAbove, level } = item;
  const { id, date, title, workType, isPublic, description } = post;
  const visibility = isPublic ? '공개' : '비공개';
  const dotTop = axisTop + DOT_CENTER;
  const cardTop = isAbove
    ? axisTop - getLevelOffset(level) - CARD_HEIGHT
    : axisTop + AXIS_HEIGHT + getLevelOffset(level);
  const lineTop = isAbove ? cardTop + CARD_HEIGHT : dotTop;
  const lineBottom = isAbove ? dotTop : cardTop;

  return (
    <li data-private={!isPublic || undefined} className="group">
      <span
        style={{ left: x, top: lineTop, height: lineBottom - lineTop }}
        className="absolute border-l border-(--text-muted)"
      />
      <span
        style={{ left: x, top: dotTop }}
        className="absolute size-2.5 -translate-1/2 rounded-full bg-(--button-primary) group-data-private:bg-(--point-purple)"
      />
      <div
        style={{ left, top: cardTop, width: CARD_WIDTH, height: CARD_HEIGHT }}
        className="absolute z-1 hover:z-10 focus-within:z-10"
      >
        <Link
          href={ROUTES.post(id)}
          className="peer flex size-full flex-col justify-center rounded-(--radius-sm) border border-(--text-muted) bg-(--bg-sub) px-(--space-xs) group-data-private:border-(--point-purple) group-data-private:bg-(--point-purple) group-data-private:text-(--text-inverse)"
        >
          <span className="type-caption flex w-full items-center justify-between">
            {formatDots(date)}
            <span className="rounded-(--radius-sm) border border-(--text-muted) bg-(--bg-default) px-1 text-(--text-default)">
              {workType}
            </span>
          </span>
          <span className="mt-0.5 w-full truncate text-(length:--fs-body-sub) leading-5.5 font-medium tracking-tight">
            {title}
          </span>
          <span className="type-caption">
            {visibility} · {workType}
          </span>
        </Link>
        <span className="type-caption pointer-events-none invisible absolute bottom-full left-0 mb-1 w-full rounded-(--radius-sm) bg-(--bg-strong) px-(--space-xs) py-1 text-(--text-inverse) peer-hover:visible peer-focus-visible:visible">
          {formatDots(date)} · {visibility} · {workType}
          <span className="block truncate">{description || title}</span>
        </span>
      </div>
    </li>
  );
}

import { getTimelineLayout, AXIS_HEIGHT } from './timeline-layout';
import { TimelineEventItem } from './TimelineEventItem';

import type { DateRange, GrowthPost } from './types';

type TimelineChartProps = {
  posts: GrowthPost[];
  period: DateRange;
};

// 가로축이 시간인 연혁 차트. 왼쪽이 과거, 오른쪽이 최신이다.
export function TimelineChart({ posts, period }: TimelineChartProps) {
  const { width, items, ticks, aboveHeight, belowHeight } = getTimelineLayout(posts, period);

  return (
    // 카드에 마우스를 올리면 나오는 설명이 잘리지 않도록 위쪽 여백을 둔다.
    <div
      role="region"
      aria-label="활동 타임라인 차트"
      tabIndex={0}
      className="my-auto overflow-x-auto pt-16 pb-(--space-xs)"
    >
      <div
        style={{ width, height: aboveHeight + AXIS_HEIGHT + belowHeight }}
        className="relative mx-auto"
      >
        <div
          style={{ top: aboveHeight, height: AXIS_HEIGHT }}
          className="type-caption absolute inset-x-0 text-(--text-sub)"
          aria-hidden
        >
          <span className="absolute inset-x-0 top-3 h-1.5 rounded-full bg-(--border-default)" />
          {ticks.map(({ month, x, label, yearLabel }) => (
            <span
              key={month}
              style={{ left: x }}
              className="absolute top-2 flex items-center gap-1 border-l border-(--text-muted) pt-4 pl-1 whitespace-nowrap"
            >
              {yearLabel && (
                <b className="rounded-full bg-(--button-primary) px-1.5 text-(--text-inverse)">
                  {yearLabel}
                </b>
              )}
              {label}
            </span>
          ))}
        </div>
        <ol aria-label="활동 목록">
          {items.map((item) => (
            <TimelineEventItem key={item.post.id} item={item} axisTop={aboveHeight} />
          ))}
        </ol>
      </div>
    </div>
  );
}

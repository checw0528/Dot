import { getMonthsInRange } from './growth-dates';

import type { DateRange, GrowthPost } from './types';

const DAY_MS = 24 * 60 * 60 * 1000;
const PX_PER_DAY = 6;
const MIN_WIDTH = 1300;
const MIN_TICK_GAP = 44;
const LANE_GAP = 8;

export const CARD_WIDTH = 218;
export const CARD_HEIGHT = 78;
export const AXIS_HEIGHT = 48;

export type TimelineItem = {
  post: GrowthPost;
  x: number; // 게시일 위치
  left: number; // 카드 왼쪽 끝
  isAbove: boolean;
  level: number; // 축에서 몇 번째로 떨어져 있는지. 0이 가장 가깝다
};

export type TimelineTick = {
  month: string;
  x: number;
  label: string;
  yearLabel: string | null;
};

const getDayIndex = (startDate: string, date: string) =>
  Math.round((Date.parse(date) - Date.parse(startDate)) / DAY_MS);

export const getLevelOffset = (level: number) => level * (CARD_HEIGHT + LANE_GAP);

function getTicks({ startDate, endDate }: DateRange, getX: (date: string) => number) {
  const ticks: TimelineTick[] = [];
  getMonthsInRange({ startDate, endDate }).forEach((month, index) => {
    const [year, monthNumber] = month.split('-').map(Number);
    ticks.push({
      month,
      x: index === 0 ? 0 : getX(`${month}-01`),
      label: `${monthNumber}월`,
      yearLabel: index === 0 || monthNumber === 1 ? `${year}년` : null,
    });
  });
  // 기간이 월말에 시작하면 첫 두 달의 글자가 겹치므로, 첫 달을 지우고 다음 달에 연도를 붙인다.
  if (ticks.length > 1 && ticks[1].x - ticks[0].x < MIN_TICK_GAP) {
    ticks.shift();
    ticks[0].yearLabel = `${ticks[0].month.slice(0, 4)}년`;
  }
  return ticks;
}

// 게시글을 게시일 위치에 놓는다. 겹치면 위 → 아래 → 더 위 → 더 아래 순서로 빈 줄을 찾아 쌓는다.
export function getTimelineLayout(posts: GrowthPost[], period: DateRange) {
  const dayCount = getDayIndex(period.startDate, period.endDate) + 1;
  const width = Math.max(MIN_WIDTH, dayCount * PX_PER_DAY);
  const getX = (date: string) => (getDayIndex(period.startDate, date) / dayCount) * width;
  const dayWidth = width / dayCount;
  const laneEnds: number[] = [];

  const items = posts.map((post): TimelineItem => {
    const x = getX(post.date) + dayWidth / 2;
    const left = Math.min(Math.max(0, x - CARD_WIDTH / 2), width - CARD_WIDTH);
    const emptyLane = laneEnds.findIndex((end) => end + LANE_GAP <= left);
    const lane = emptyLane === -1 ? laneEnds.length : emptyLane;
    laneEnds[lane] = left + CARD_WIDTH;
    return { post, x, left, isAbove: lane % 2 === 0, level: Math.floor(lane / 2) };
  });

  return {
    width,
    items,
    ticks: getTicks(period, getX),
    aboveHeight: getLevelOffset(Math.ceil(laneEnds.length / 2)),
    belowHeight: getLevelOffset(Math.floor(laneEnds.length / 2)),
  };
}

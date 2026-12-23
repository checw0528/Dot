import { getMonthsInRange } from './growth-dates';

import type { DateRange, GrowthPost, PeriodStats, WorkTypeRatio } from './types';

export const getPostsInRange = (posts: GrowthPost[], { startDate, endDate }: DateRange) =>
  posts.filter(({ date }) => date >= startDate && date <= endDate);

// 반올림해도 합이 100%가 되도록, 남는 만큼을 버린 값이 큰 순서로 1%씩 더한다.
function getWorkTypeRatios(posts: GrowthPost[], workTypes: string[]): WorkTypeRatio[] {
  const shares = workTypes.map((name) => {
    const count = posts.filter(({ workType }) => workType === name).length;
    const exact = posts.length === 0 ? 0 : (count / posts.length) * 100;
    return { name, percent: Math.floor(exact), rest: exact - Math.floor(exact) };
  });
  const missing =
    posts.length === 0 ? 0 : 100 - shares.reduce((total, { percent }) => total + percent, 0);

  [...shares]
    .sort((a, b) => b.rest - a.rest)
    .slice(0, missing)
    .forEach((share) => {
      share.percent += 1;
    });

  return shares.map(({ name, percent }) => ({ name, percent }));
}

export function getPeriodStats(
  posts: GrowthPost[],
  workTypes: string[],
  range: DateRange,
): PeriodStats {
  const periodPosts = getPostsInRange(posts, range);

  return {
    ...range,
    totalCount: periodPosts.length,
    monthlyCounts: getMonthsInRange(range).map((month) => ({
      month,
      count: periodPosts.filter(({ date }) => date.startsWith(month)).length,
    })),
    // 작업 유형이 지워진 글이 있어도 합계가 맞도록 글에 있는 이름도 함께 센다.
    workTypeRatios: getWorkTypeRatios(periodPosts, [
      ...new Set([...workTypes, ...periodPosts.map(({ workType }) => workType)]),
    ]),
  };
}

export const formatChange = (amount: number) => (amount > 0 ? `+${amount}` : String(amount));

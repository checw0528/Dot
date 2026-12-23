import type { GrowthComparison, GrowthPost, GrowthSnapshotData } from './types';

type ComparisonRow = {
  id: number;
  before_start_date: string;
  before_end_date: string;
  after_start_date: string;
  after_end_date: string;
  summary: string | null;
};

type Period = { start: string; end: string }; // YYYY-MM-DD, 양 끝 날짜를 포함한다

export const RECENT_MONTHS = 6;

export const toDotDate = (date: string) => date.replaceAll('-', '.');

// 'YYYY-MM'에서 몇 달 앞뒤로 옮긴다
export function getMovedMonthKey(monthKey: string, amount: number) {
  const [year, month] = monthKey.split('-').map(Number);
  return new Date(Date.UTC(year, month - 1 + amount, 1)).toISOString().slice(0, 7);
}

const getPostsInPeriod = (posts: GrowthPost[], { start, end }: Period) =>
  posts.filter(({ date }) => date >= start && date <= end);

// 글이 없는 달도 0건으로 넣는다
function getMonthlyCounts(posts: GrowthPost[], { start, end }: Period) {
  const months: string[] = [];
  for (
    let month = start.slice(0, 7);
    month <= end.slice(0, 7);
    month = getMovedMonthKey(month, 1)
  ) {
    months.push(month);
  }
  return months.map((month) => ({
    month: toDotDate(month),
    count: posts.filter(({ date }) => date.startsWith(month)).length,
  }));
}

function getShares(posts: GrowthPost[]) {
  const counts = new Map<string, number>();
  posts.forEach(({ workType }) => counts.set(workType, (counts.get(workType) ?? 0) + 1));
  return [...counts]
    .sort(([, a], [, b]) => b - a)
    .map(([label, count]) => ({ label, percent: Math.round((count / posts.length) * 100) }));
}

function toSnapshot(
  name: string,
  badge: string,
  posts: GrowthPost[],
  period: Period,
): GrowthSnapshotData {
  return {
    label: `${name} · ${toDotDate(period.start)} ~ ${toDotDate(period.end)}`,
    badge,
    monthlyCounts: getMonthlyCounts(posts, period),
    shares: getShares(posts),
  };
}

export function toGrowthComparison(
  row: ComparisonRow,
  index: number,
  posts: GrowthPost[],
): GrowthComparison {
  const before = { start: row.before_start_date, end: row.before_end_date };
  const after = { start: row.after_start_date, end: row.after_end_date };
  const beforePosts = getPostsInPeriod(posts, before);
  const afterPosts = getPostsInPeriod(posts, after);
  const change = afterPosts.length - beforePosts.length;

  return {
    id: row.id,
    name: `비교 ${index + 1}`,
    period: `${toDotDate(before.start.slice(0, 7))} ~ ${toDotDate(after.end.slice(0, 7))}`,
    before: toSnapshot('BEFORE', '기준 시점', beforePosts, before),
    after: toSnapshot(
      'AFTER',
      `성장 지표 (${change > 0 ? '+' : ''}${change}건)`,
      afterPosts,
      after,
    ),
    summary: row.summary?.trim() || '작성한 변화 요약이 없어요.',
  };
}

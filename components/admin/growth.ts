import { formatRange } from '@/components/growth/growth-dates';
import { formatChange, getPeriodStats } from '@/components/growth/growth-stats';

import type { GrowthPost, PeriodStats } from '@/components/growth/types';
import type { GrowthComparison, GrowthSnapshotData } from './types';

type ComparisonRow = {
  id: number;
  before_start_date: string;
  before_end_date: string;
  after_start_date: string;
  after_end_date: string;
  summary: string | null;
};

export const toDotDate = (date: string) => date.replaceAll('-', '.');

function toSnapshot(name: string, badge: string, stats: PeriodStats): GrowthSnapshotData {
  return {
    label: `${name} · ${formatRange(stats)}`,
    badge,
    monthlyCounts: stats.monthlyCounts.map(({ month, count }) => ({
      month: toDotDate(month),
      count,
    })),
    shares:
      stats.totalCount === 0
        ? []
        : stats.workTypeRatios.map(({ name: label, percent }) => ({ label, percent })),
  };
}

// 회원의 성장 기록 화면과 숫자가 다르지 않도록 같은 함수(getPeriodStats)로 계산한다
export function toGrowthComparison(
  row: ComparisonRow,
  index: number,
  posts: GrowthPost[],
  workTypes: string[],
): GrowthComparison {
  const input = {
    before: { startDate: row.before_start_date, endDate: row.before_end_date },
    after: { startDate: row.after_start_date, endDate: row.after_end_date },
    summary: row.summary ?? '',
  };
  const before = getPeriodStats(posts, workTypes, input.before);
  const after = getPeriodStats(posts, workTypes, input.after);

  return {
    id: row.id,
    name: `비교 ${index + 1}`,
    period: `${toDotDate(before.startDate.slice(0, 7))} ~ ${toDotDate(after.endDate.slice(0, 7))}`,
    before: toSnapshot('BEFORE', '기준 시점', before),
    after: toSnapshot(
      'AFTER',
      `성장 지표 (${formatChange(after.totalCount - before.totalCount)}건)`,
      after,
    ),
    summary: input.summary.trim() || '작성한 변화 요약이 없어요.',
    input,
  };
}

import { ROUTES } from '@/lib/routes';

import { getMovedMonth, isValidDate } from './growth-dates';

import type { DateRange } from './types';

export type TimelineRangeKey = 'recent' | 'year' | 'two-years' | 'custom';

export const TIMELINE_RANGES: { key: TimelineRangeKey; label: string }[] = [
  { key: 'recent', label: '최근 6개월 (기본)' },
  { key: 'year', label: '올해 전체' },
  { key: 'two-years', label: '작년~올해' },
];

const RECENT_MONTH_COUNT = 6;

// 성장 기록 주소의 쿼리(?view=, ?comparison=, ?edit=, ?range=, ?from=, ?to=)에 담기는 값
export type GrowthQuery = {
  isManaging: boolean;
  isEditing: boolean;
  comparisonId: number | null;
  range: TimelineRangeKey;
  customPeriod: DateRange | null;
};

type SearchParams = Record<string, string | string[] | undefined>;

const getFirst = (value: string | string[] | undefined) =>
  (Array.isArray(value) ? value[0] : value) ?? '';

// 주소에 이상한 값이 들어 있으면 기본값으로 바꾼다.
export function parseGrowthQuery(params: SearchParams): GrowthQuery {
  const comparisonId = Number(getFirst(params.comparison));
  const range = getFirst(params.range);
  const customPeriod = { startDate: getFirst(params.from), endDate: getFirst(params.to) };
  const isCustom =
    range === 'custom' &&
    isValidDate(customPeriod.startDate) &&
    isValidDate(customPeriod.endDate) &&
    customPeriod.startDate <= customPeriod.endDate;

  return {
    isManaging: getFirst(params.view) === 'manage',
    isEditing: getFirst(params.edit) === '1',
    comparisonId: Number.isSafeInteger(comparisonId) && comparisonId > 0 ? comparisonId : null,
    range: isCustom
      ? 'custom'
      : (TIMELINE_RANGES.find(({ key }) => key === range)?.key ?? 'recent'),
    customPeriod: isCustom ? customPeriod : null,
  };
}

// 기본값은 주소에서 뺀다.
export function getGrowthHref(query: Partial<GrowthQuery> = {}) {
  const params = new URLSearchParams();
  if (query.isManaging) params.set('view', 'manage');
  if (query.comparisonId) params.set('comparison', String(query.comparisonId));
  if (query.isEditing) params.set('edit', '1');
  if (query.range === 'custom' && query.customPeriod) {
    params.set('range', 'custom');
    params.set('from', query.customPeriod.startDate);
    params.set('to', query.customPeriod.endDate);
  } else if (query.range && query.range !== 'custom' && query.range !== 'recent') {
    params.set('range', query.range);
  }

  const queryString = params.toString();
  return `${ROUTES.growth}${queryString ? `?${queryString}` : ''}`;
}

export function getTimelinePeriod({ range, customPeriod }: GrowthQuery, today: string): DateRange {
  if (range === 'custom' && customPeriod) return customPeriod;

  const year = Number(today.slice(0, 4));
  if (range === 'year') return { startDate: `${year}-01-01`, endDate: today };
  if (range === 'two-years') return { startDate: `${year - 1}-01-01`, endDate: today };
  return {
    startDate: `${getMovedMonth(today.slice(0, 7), 1 - RECENT_MONTH_COUNT)}-01`,
    endDate: today,
  };
}

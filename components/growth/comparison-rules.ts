import { formatDots, formatRange, getLastDateWithinYear, isValidDate } from './growth-dates';

import type { DateRange, PeriodError } from './types';

export const MAX_COMPARISON_COUNT = 3;
export const MAX_SUMMARY_LENGTH = 500;

const isOverlapped = (a: DateRange, b: DateRange) =>
  a.startDate <= b.endDate && b.startDate <= a.endDate;

function getRangeErrors(name: string, range: DateRange, today: string): PeriodError[] {
  const { startDate, endDate } = range;
  const id = name.toLowerCase();

  if (!isValidDate(startDate) || !isValidDate(endDate)) {
    return [
      {
        id: `${id}-invalid`,
        title: `${name} 기간 설정`,
        label: '날짜 오류',
        value: formatRange(range),
        message: '올바른 날짜가 아니에요. 날짜를 다시 선택해 주세요.',
      },
    ];
  }
  if (startDate > endDate) {
    return [
      {
        id: `${id}-reversed`,
        title: `${name} 기간 설정`,
        label: '기간 순서 오류',
        value: formatRange(range),
        message: '시작일은 종료일보다 늦을 수 없어요.',
      },
    ];
  }

  const errors: PeriodError[] = [];
  if (endDate > getLastDateWithinYear(startDate)) {
    errors.push({
      id: `${id}-too-long`,
      title: `${name} 기간 설정`,
      label: '12개월 초과',
      value: formatRange(range),
      message: '비교 기간은 최대 12개월(1년)까지만 설정할 수 있어요.',
    });
  }
  if (endDate > today) {
    errors.push({
      id: `${id}-future`,
      title: '미래 날짜 선택 오류',
      label: '미래 날짜 선택 불가',
      value: `${name} 종료: ${formatDots(endDate)} > 오늘: ${formatDots(today)}`,
      message: `${name} 종료일은 오늘 이후 날짜로 설정할 수 없어요.`,
    });
  }
  return errors;
}

// 화면과 저장할 때(actions.ts) 같은 규칙을 쓴다. 아직 고르지 않은 기간은 검사하지 않는다.
export function getPeriodErrors(
  before: DateRange | null,
  after: DateRange | null,
  today: string,
): PeriodError[] {
  const errors = [
    ...(before ? getRangeErrors('Before', before, today) : []),
    ...(after ? getRangeErrors('After', after, today) : []),
  ];
  if (!before || !after) return errors;

  if (isOverlapped(before, after)) {
    errors.push({
      id: 'overlap',
      title: '비교 기간 설정',
      label: '기간 겹침 오류',
      value: `Before: ${formatRange(before)} / After: ${formatRange(after)}`,
      message: 'Before 기간과 After 기간은 서로 겹칠 수 없어요. 날짜를 확인해 주세요.',
    });
  } else if (before.startDate > after.endDate) {
    errors.push({
      id: 'wrong-order',
      title: '기간 순서 오류',
      label: '기간 순서 오류',
      value: `Before 종료 ${formatDots(before.endDate)} > After 시작 ${formatDots(after.startDate)}`,
      message: 'Before 종료일은 After 시작일 이전 날짜여야 해요.',
    });
  }
  return errors;
}

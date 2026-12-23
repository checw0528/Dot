import type { DateRange } from './types';

const DATE_PATTERN = /^\d{4}-\d{2}-\d{2}$/;

const toIso = (time: number) => new Date(time).toISOString().slice(0, 10);

export const formatDots = (date: string) => date.replaceAll('-', '.');

export const formatRange = ({ startDate, endDate }: DateRange) =>
  `${formatDots(startDate)} ~ ${formatDots(endDate)}`;

// 2월 30일처럼 달력에 없는 날짜도 걸러낸다.
export function isValidDate(value: string) {
  if (!DATE_PATTERN.test(value)) return false;
  const time = Date.parse(value);
  return !Number.isNaN(time) && toIso(time) === value;
}

// month는 'YYYY-MM' 모양이다.
export function getMovedMonth(month: string, amount: number) {
  const [year, monthNumber] = month.split('-').map(Number);
  return toIso(Date.UTC(year, monthNumber - 1 + amount, 1)).slice(0, 7);
}

// 시작일부터 12개월이 되는 마지막 날. 2025-03-01이면 2026-02-28이다.
export function getLastDateWithinYear(startDate: string) {
  const [year, month, day] = startDate.split('-').map(Number);
  return toIso(Date.UTC(year + 1, month - 1, day - 1));
}

export function getMonthsInRange({ startDate, endDate }: DateRange) {
  const lastMonth = endDate.slice(0, 7);
  const months: string[] = [];
  for (let month = startDate.slice(0, 7); month <= lastMonth; month = getMovedMonth(month, 1)) {
    months.push(month);
  }
  return months;
}

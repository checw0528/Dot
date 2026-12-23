import type { DateRange } from './types';

const DAY_MS = 24 * 60 * 60 * 1000;
const DAYS_PER_WEEK = 7;

export type CalendarDay = {
  date: string;
  dayOfMonth: number;
  isCurrentMonth: boolean;
  isInRange: boolean;
  isRangeEdge: boolean;
};

// month는 '2026.10' 모양이다. 일요일부터 토요일까지 한 주씩 묶어 돌려준다.
export function getCalendarWeeks(month: string, { startDate, endDate }: DateRange) {
  const [year, monthNumber] = month.split('.').map(Number);
  const firstTime = Date.UTC(year, monthNumber - 1, 1);
  const leadingDays = new Date(firstTime).getUTCDay();
  const daysInMonth = new Date(Date.UTC(year, monthNumber, 0)).getUTCDate();
  const weekCount = Math.ceil((leadingDays + daysInMonth) / DAYS_PER_WEEK);

  return Array.from({ length: weekCount }, (_week, weekIndex) =>
    Array.from({ length: DAYS_PER_WEEK }, (_day, dayIndex): CalendarDay => {
      const dayOffset = weekIndex * DAYS_PER_WEEK + dayIndex - leadingDays;
      const date = new Date(firstTime + dayOffset * DAY_MS)
        .toISOString()
        .slice(0, 10)
        .replaceAll('-', '.');

      return {
        date,
        dayOfMonth: Number(date.slice(-2)),
        isCurrentMonth: date.startsWith(month),
        isInRange: date >= startDate && date <= endDate,
        isRangeEdge: date === startDate || date === endDate,
      };
    }),
  );
}

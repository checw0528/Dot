export const WEEKDAYS = ['일', '월', '화', '수', '목', '금', '토'];

export type YearMonth = { year: number; month: number }; // month는 1~12

export type CalendarDay = {
  date: string; // YYYY-MM-DD
  month: number;
  day: number;
  isCurrentMonth: boolean;
  isWeekend: boolean;
};

const DAY_MS = 24 * 60 * 60 * 1000;

export function toYearMonth(date: string): YearMonth {
  const [year, month] = date.split('-').map(Number);
  return { year, month };
}

export function getMovedMonth({ year, month }: YearMonth, amount: number): YearMonth {
  const moved = new Date(Date.UTC(year, month - 1 + amount, 1));
  return { year: moved.getUTCFullYear(), month: moved.getUTCMonth() + 1 };
}

// 앞뒤 달의 날짜로 빈칸을 채워 일요일부터 토요일까지 주 단위로 만든다
export function getCalendarDays({ year, month }: YearMonth): CalendarDay[] {
  const firstWeekday = new Date(Date.UTC(year, month - 1, 1)).getUTCDay();
  const lastDay = new Date(Date.UTC(year, month, 0)).getUTCDate();
  const cellCount = Math.ceil((firstWeekday + lastDay) / 7) * 7;

  return Array.from({ length: cellCount }, (_, i) => {
    const cell = new Date(Date.UTC(year, month - 1, i - firstWeekday + 1));
    return {
      date: cell.toISOString().slice(0, 10),
      month: cell.getUTCMonth() + 1,
      day: cell.getUTCDate(),
      isCurrentMonth: cell.getUTCMonth() + 1 === month,
      isWeekend: i % 7 === 0 || i % 7 === 6,
    };
  });
}

export function getDaysLeft(date: string, today: string) {
  return Math.round((Date.parse(date) - Date.parse(today)) / DAY_MS);
}

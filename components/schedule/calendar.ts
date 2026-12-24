import type { Schedule } from './types';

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

// 서버는 UTC로 돌기 때문에 한국 시간 기준으로 오늘 날짜를 만든다 (YYYY-MM-DD)
// TODO: lib/date.ts가 만들어지면 옮긴다
export function getDdayLabel(daysLeft: number) {
  if (daysLeft === 0) return 'D-Day';
  return daysLeft > 0 ? `D-${daysLeft}` : `D+${-daysLeft}`;
}

export function getTodayInKorea() {
  return new Intl.DateTimeFormat('sv-SE', { timeZone: 'Asia/Seoul' }).format(new Date());
}

// 오늘부터의 일정. 남은 일정을 먼저, 완료한 일정을 뒤에 둔다
export function getUpcomingSchedules(schedules: Schedule[], today: string) {
  const upcoming = schedules.filter(({ date }) => date >= today);
  return [
    ...upcoming.filter(({ isCompleted }) => !isCompleted),
    ...upcoming.filter(({ isCompleted }) => isCompleted),
  ];
}

export function getScheduleNotice({ date, type, isCompleted }: Schedule, today: string) {
  const daysLeft = getDaysLeft(date, today);
  if (isCompleted || daysLeft <= 0) return '';
  return type === 'contest' || type === 'certificate'
    ? `마감이 ${daysLeft}일 남았어요!`
    : `일정까지 ${daysLeft}일 남았어요.`;
}

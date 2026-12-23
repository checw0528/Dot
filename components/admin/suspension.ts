export const SUSPENSION_PERIODS = ['1일', '3일', '7일', '1개월', '1년', '영구'] as const;

export type SuspensionPeriod = (typeof SUSPENSION_PERIODS)[number];

// 정지 시작일(YYYY-MM-DD)에 기간을 더해 해제 예정일을 만든다. 영구 정지는 해제일이 없다
export function getReleaseDate(startDate: string, period: SuspensionPeriod) {
  if (period === '영구') return '없음 (영구 정지)';

  const [year, month, day] = startDate.split('-').map(Number);
  const released = {
    '1일': new Date(Date.UTC(year, month - 1, day + 1)),
    '3일': new Date(Date.UTC(year, month - 1, day + 3)),
    '7일': new Date(Date.UTC(year, month - 1, day + 7)),
    '1개월': new Date(Date.UTC(year, month, day)),
    '1년': new Date(Date.UTC(year + 1, month - 1, day)),
  }[period];

  return `${released.toISOString().slice(0, 10).replaceAll('-', '.')} 00:00`;
}

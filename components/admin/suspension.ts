export const SUSPENSION_DURATIONS = ['1d', '3d', '7d', '1m', '1y', 'permanent'] as const;

export type SuspensionDuration = (typeof SUSPENSION_DURATIONS)[number];

export const SUSPENSION_LABELS: Record<SuspensionDuration, string> = {
  '1d': '1일',
  '3d': '3일',
  '7d': '7일',
  '1m': '1개월',
  '1y': '1년',
  permanent: '영구',
};

const MONTHS: Partial<Record<SuspensionDuration, number>> = { '1m': 1, '1y': 12 };
const DAYS: Partial<Record<SuspensionDuration, number>> = { '1d': 1, '3d': 3, '7d': 7 };

export function toSuspensionDuration(value: string | null) {
  return SUSPENSION_DURATIONS.find((duration) => duration === value) ?? null;
}

// 오늘(YYYY-MM-DD) 정지하면 언제 풀리는지 미리 보여준다. 실제 해제 시각은 DB가 계산한다
export function getReleaseDate(today: string, duration: SuspensionDuration) {
  if (duration === 'permanent') return '없음 (영구 정지)';

  const [year, month, day] = today.split('-').map(Number);
  const targetMonth = month - 1 + (MONTHS[duration] ?? 0);
  // 1월 31일의 한 달 뒤처럼 없는 날짜는 그 달의 마지막 날로 맞춘다
  const lastDay = new Date(Date.UTC(year, targetMonth + 1, 0)).getUTCDate();
  const released = new Date(
    Date.UTC(year, targetMonth, Math.min(day, lastDay) + (DAYS[duration] ?? 0)),
  );
  return released.toISOString().slice(0, 10).replaceAll('-', '.');
}

type SuspensionPeriod = { suspended_until: string | null; is_permanently_suspended: boolean };

// 기간이 지난 정지는 자동으로 풀린 것으로 본다
export const isAccountSuspended = (account: SuspensionPeriod | null | undefined) =>
  account?.is_permanently_suspended === true ||
  (account?.suspended_until != null && Date.parse(account.suspended_until) > Date.now());

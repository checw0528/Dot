import { format, formatDistanceToNow } from 'date-fns';
import { ko } from 'date-fns/locale';

const KST_OFFSET_MINUTES = 9 * 60;

// 서버(UTC)와 브라우저 어디서 불러도 한국 시간으로 표시되도록 맞춥니다.
function toKst(date: string | number | Date): Date {
  const source = new Date(date);
  return new Date(source.getTime() + (source.getTimezoneOffset() + KST_OFFSET_MINUTES) * 60_000);
}

export function formatDate(date: string | number | Date): string {
  return format(toKst(date), 'yyyy.MM.dd', { locale: ko });
}

export function formatDateTime(date: string | number | Date): string {
  return format(toKst(date), 'yyyy.MM.dd a h:mm', { locale: ko });
}

export function formatRelative(date: string | number | Date): string {
  // DB 시계가 조금 빠르면 방금 쓴 글이 '1분 미만 후'로 나오므로 1분 안은 따로 표시합니다.
  if (Date.now() - new Date(date).getTime() < 60_000) return '방금 전';
  return formatDistanceToNow(new Date(date), { addSuffix: true, locale: ko });
}

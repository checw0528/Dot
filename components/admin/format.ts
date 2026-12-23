// DB의 시각(UTC)을 한국 날짜로 바꾼다. 예: 2026.12.23
// TODO: lib/date.ts가 만들어지면 formatDate로 바꾼다
export function formatKoreanDate(value: string) {
  return new Intl.DateTimeFormat('sv-SE', { timeZone: 'Asia/Seoul' })
    .format(new Date(value))
    .replaceAll('-', '.');
}

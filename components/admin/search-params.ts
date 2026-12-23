import type { SearchType } from './types';

// 주소의 ?page= 같은 값은 무엇이든 올 수 있어서 1 이상의 정수만 받는다
export function toPage(value: string | undefined) {
  const page = Number(value);
  return Number.isSafeInteger(page) && page >= 1 && page <= 10_000 ? page : 1;
}

export function toSearchType(value: string | undefined): SearchType {
  return value === 'users' || value === 'posts' || value === 'comments' ? value : 'all';
}

import { ROUTES } from '@/lib/routes';

import type { SearchType } from './types';

// 댓글 관리 목록에서 이 댓글이 있는 줄. page를 모르면 비워 둔다. 댓글 관리 화면이 그 댓글이 있는 페이지를 찾아 준다
export const getCommentHref = (commentId: number, page?: number) =>
  `${ROUTES.adminComments}?${page ? `page=${page}&` : ''}comment=${commentId}#comment-${commentId}`;

// 주소의 ?comment= 값. 댓글 번호가 아니면 null
export function toCommentId(value: string | undefined) {
  const id = Number(value);
  return Number.isSafeInteger(id) && id >= 1 ? id : null;
}

// 주소의 ?page= 같은 값은 무엇이든 올 수 있어서 1 이상의 정수만 받는다
export function toPage(value: string | undefined) {
  const page = Number(value);
  return Number.isSafeInteger(page) && page >= 1 && page <= 10_000 ? page : 1;
}

export function toSearchType(value: string | undefined): SearchType {
  return value === 'users' || value === 'posts' || value === 'comments' ? value : 'all';
}

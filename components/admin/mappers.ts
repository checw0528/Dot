import { formatKoreanDate } from './format';

import type { PostStatus, UserRole } from './types';

const WITHDRAWN_NAME = '탈퇴한 사용자';

export const toAuthorName = (nickname: string | null | undefined, isSuspended = false) =>
  `${nickname ?? WITHDRAWN_NAME}${isSuspended ? ' (정지됨)' : ''}`;

export const toUserRole = (role: string): UserRole => (role === 'admin' ? 'admin' : 'user');

export function toPostStatus(status: string, visibility: string): PostStatus {
  if (status !== 'published') return '임시저장';
  return visibility === 'public' ? '공개' : '비공개';
}

type PostSource = {
  id: number;
  title: string | null;
  status: string;
  visibility: string;
  created_at: string;
};

export function toAdminPost(
  post: PostSource,
  names: (string | null | undefined)[],
  author: string,
) {
  return {
    id: post.id,
    title: post.title || '제목 없음',
    authorName: author,
    category: names.filter(Boolean).join(' · ') || '-',
    status: toPostStatus(post.status, post.visibility),
    createdAt: formatKoreanDate(post.created_at),
  };
}

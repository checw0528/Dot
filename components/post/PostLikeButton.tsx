'use client';

import { useSyncExternalStore } from 'react';
import { Heart } from 'lucide-react';

// 상세페이지와 댓글창이 같은 좋아요 상태를 함께 씁니다 (새로고침해도 유지)
const KEY = 'dot-liked-';
const listeners = new Set<() => void>();
const memory = new Map<string, boolean>();

function read(postId: string) {
  const saved = memory.get(postId);
  if (saved !== undefined) return saved;
  try {
    return localStorage.getItem(KEY + postId) === '1';
  } catch {
    return false;
  }
}

function toggle(postId: string) {
  const next = !read(postId);
  memory.set(postId, next);
  try {
    localStorage.setItem(KEY + postId, next ? '1' : '0');
  } catch {}
  listeners.forEach((notify) => notify());
}

function subscribe(notify: () => void) {
  listeners.add(notify);
  return () => {
    listeners.delete(notify);
  };
}

export function PostLikeButton({ postId = '1' }: { postId?: string }) {
  const liked = useSyncExternalStore(subscribe, () => read(postId), () => false);

  return (
    <button
      type="button"
      aria-label="좋아요"
      aria-pressed={liked}
      onClick={() => toggle(postId)}
      style={{ display: 'inline-flex', alignItems: 'center', gap: 4, cursor: 'pointer' }}
    >
      <Heart size={17} color={liked ? '#b91c1c' : 'currentColor'} fill={liked ? '#b91c1c' : 'none'} />
      1.2k
    </button>
  );
}

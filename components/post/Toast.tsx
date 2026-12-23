'use client';

import { useCallback, useEffect, useState } from 'react';

const TOAST_MS = 3000;
const WRAPPER_CLASS = 'pointer-events-none fixed inset-x-0 bottom-8 z-50 flex justify-center px-4';
const MESSAGE_CLASS =
  'type-caption rounded-(--radius-sm) bg-(--bg-strong) px-(--space-sm) py-(--space-xs) text-(--text-inverse)';

// 저장·삭제 뒤 다른 화면으로 이동해도 안내가 남도록, 화면(React) 바깥의 body에 직접 띄웁니다.
export function showPageToast(message: string) {
  const wrapper = document.createElement('div');
  wrapper.setAttribute('role', 'status');
  wrapper.className = WRAPPER_CLASS;
  document.body.append(wrapper);
  // 빈 칸을 먼저 넣고 글을 채워야 화면 낭독기가 읽어 줍니다.
  requestAnimationFrame(() => {
    const text = document.createElement('p');
    text.className = MESSAGE_CLASS;
    text.textContent = message;
    wrapper.append(text);
  });
  setTimeout(() => wrapper.remove(), TOAST_MS);
}

export function useToast() {
  const [toast, setToast] = useState<{ id: number; message: string } | null>(null);

  useEffect(() => {
    if (!toast) return;
    const timer = setTimeout(() => setToast(null), TOAST_MS);
    return () => clearTimeout(timer);
  }, [toast]);

  const showToast = useCallback((message: string) => setToast({ id: Date.now(), message }), []);
  return { message: toast?.message ?? null, showToast };
}

export function Toast({ message }: { message: string | null }) {
  return (
    <div role="status" className={WRAPPER_CLASS}>
      {message && <p className={MESSAGE_CLASS}>{message}</p>}
    </div>
  );
}

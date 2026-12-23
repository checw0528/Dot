'use client';

import { useCallback, useEffect, useState } from 'react';

const TOAST_MS = 3000;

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
    <div
      role="status"
      className="pointer-events-none fixed inset-x-0 bottom-8 z-50 flex justify-center px-4"
    >
      {message && (
        <p className="type-caption rounded-(--radius-sm) bg-(--bg-strong) px-(--space-sm) py-(--space-xs) text-(--text-inverse)">
          {message}
        </p>
      )}
    </div>
  );
}

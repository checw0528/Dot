'use client';

import { useEffect, useEffectEvent, useState } from 'react';
import { clsx } from 'clsx';
import { CircleCheck } from 'lucide-react';

type ToastProps = {
  message: string;
  onDone: () => void; // 다 사라진 뒤 실행할 함수
  className?: string; // 위치. 없으면 화면 아래쪽 가운데
};

const SCREEN_BOTTOM_CLASS = 'fixed inset-x-(--space-md) bottom-(--space-lg) z-50 mx-auto';
const ENTER_MS = 800; // 창이 바뀌기를 기다렸다가(delay-300) 나타나는 시간(duration-500)
const VISIBLE_MS = 3000;
const FADE_MS = 500; // duration-500과 같은 값

// 아래에서 올라오며 나타나고, 3초 뒤 서서히 사라진다
export function Toast({ message, onDone, className = SCREEN_BOTTOM_CLASS }: ToastProps) {
  const [isFading, setIsFading] = useState(false);
  const handleDone = useEffectEvent(onDone);

  useEffect(() => {
    const fadeTimer = setTimeout(() => setIsFading(true), ENTER_MS + VISIBLE_MS);
    const doneTimer = setTimeout(() => handleDone(), ENTER_MS + VISIBLE_MS + FADE_MS);
    return () => {
      clearTimeout(fadeTimer);
      clearTimeout(doneTimer);
    };
  }, []);

  return (
    <p
      role="status"
      className={clsx(
        'flex h-13.5 max-w-137.5 shrink-0 items-center justify-between rounded-(--radius-sm) bg-(--point-purple-darkest) px-(--space-sm) text-(length:--fs-body-sub) leading-5.5 text-(--text-inverse) transition duration-500 starting:translate-y-4 starting:opacity-0',
        isFading ? 'translate-y-4 opacity-0' : 'delay-300',
        className,
      )}
    >
      {message}
      <CircleCheck className="size-4" />
    </p>
  );
}

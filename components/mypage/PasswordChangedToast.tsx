'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { clsx } from 'clsx';
import { CircleCheck } from 'lucide-react';

import { ROUTES } from './mypage-routes';

const ENTER_MS = 800; // 창이 열리기를 기다렸다가(delay-300) 나타나는 시간(duration-500)
const VISIBLE_MS = 3000;
const FADE_MS = 500; // duration-500과 같은 값

// 아래에서 올라오며 나타나고, 3초 뒤 서서히 사라진다.
// 다 사라지면 주소에서 changed=password를 지워서 새로고침해도 다시 뜨지 않게 한다
export function PasswordChangedToast() {
  const [isFading, setIsFading] = useState(false);
  const router = useRouter();

  useEffect(() => {
    const fadeTimer = setTimeout(() => setIsFading(true), ENTER_MS + VISIBLE_MS);
    const removeTimer = setTimeout(
      () => {
        router.replace(`${ROUTES.profile}?tab=account`, { scroll: false });
      },
      ENTER_MS + VISIBLE_MS + FADE_MS,
    );
    return () => {
      clearTimeout(fadeTimer);
      clearTimeout(removeTimer);
    };
  }, [router]);

  return (
    <p
      role="status"
      className={clsx(
        'sticky bottom-(--space-sm) mx-auto mt-auto flex h-13.5 w-full max-w-137.5 shrink-0 items-center justify-between rounded-(--radius-sm) bg-(--point-purple-darkest) px-(--space-sm) text-(--text-inverse) transition duration-500 starting:translate-y-4 starting:opacity-0',
        isFading ? 'translate-y-4 opacity-0' : 'delay-300',
      )}
    >
      비밀번호를 변경했어요.
      <CircleCheck className="size-4" />
    </p>
  );
}

'use client';

import { useEffect, useState } from 'react';
import { ArrowRight } from 'lucide-react';

import type { Deadline } from './types';

// 배너가 떠 있는 시간. 숫자를 키우면 더 오래 보인다.
const VISIBLE_DURATION_MS = 7_000;

type DeadlineBannerProps = {
  deadline: Deadline;
};

export function DeadlineBanner({ deadline }: DeadlineBannerProps) {
  const [isHidden, setIsHidden] = useState(false);

  useEffect(() => {
    const timerId = setTimeout(() => setIsHidden(true), VISIBLE_DURATION_MS);

    return () => clearTimeout(timerId);
  }, []);

  return (
    // TODO: lib/routes.ts가 생기면 <Link href={ROUTES.schedule}>로 바꾼다.
    <button
      type="button"
      data-hidden={isHidden || undefined}
      className="type-caption mx-auto mt-(--space-sm) flex h-12 w-full max-w-100 cursor-pointer items-center gap-(--space-xs) rounded-full border border-(--point-error) bg-(--bg-default) px-(--space-sm) shadow-md transition-all duration-700 not-hover:not-focus-visible:data-hidden:invisible not-hover:not-focus-visible:data-hidden:translate-x-5/4 not-hover:not-focus-visible:data-hidden:opacity-0 xl:absolute xl:top-(--space-lg) xl:right-(--space-sm) xl:mt-0 xl:w-7/25 starting:translate-x-5/4 starting:opacity-0"
    >
      <span className="flex h-5 items-center rounded-full bg-(--border-default) px-(--space-xs) text-(--point-error)">
        마감임박
      </span>
      <span>
        {deadline.title} <span className="text-(--point-error)">D-{deadline.daysLeft}</span>
      </span>
      <span className="ml-auto text-(--text-sub)">확인하러 가기</span>
      <ArrowRight className="size-3.5 text-(--text-sub)" aria-hidden />
    </button>
  );
}

import { ArrowRight } from 'lucide-react';

import type { Deadline } from './types';

type DeadlineBannerProps = {
  deadline: Deadline;
};

export function DeadlineBanner({ deadline }: DeadlineBannerProps) {
  return (
    // TODO: lib/routes.ts가 생기면 <Link href={ROUTES.schedule}>로 바꾼다.
    <button
      type="button"
      className="type-caption mt-(--space-sm) flex h-12 w-full max-w-100 cursor-pointer items-center gap-(--space-xs) rounded-full border border-(--point-error) bg-(--bg-default) px-(--space-sm) shadow-md xl:absolute xl:top-(--space-xl) xl:right-(--space-sm) xl:mt-0 xl:w-7/25"
    >
      <span className="rounded-full bg-(--border-default) px-2 py-0.5 text-(--point-error)">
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

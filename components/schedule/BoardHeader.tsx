import { ChevronLeft, ChevronRight } from 'lucide-react';

import type { YearMonth } from './calendar';

type BoardHeaderProps = {
  yearMonth: YearMonth;
  onMove: (amount: number) => void;
  onToday: () => void;
  onCreate: () => void;
};

const MOVE_CLASS =
  'flex h-9 cursor-pointer items-center justify-center rounded-(--radius-sm) border border-(--border-default) text-(length:--fs-body-sub) font-medium';

export function BoardHeader({ yearMonth, onMove, onToday, onCreate }: BoardHeaderProps) {
  return (
    <header className="flex flex-wrap items-center justify-between gap-(--space-xs) p-(--space-sm)">
      <div className="flex items-center gap-(--space-sm)">
        <h2
          aria-live="polite"
          className="text-(length:--fs-h3) leading-7 font-bold whitespace-nowrap"
        >
          {yearMonth.year}년 {yearMonth.month}월
        </h2>
        <div className="flex gap-1">
          <button
            type="button"
            aria-label="이전 달"
            onClick={() => onMove(-1)}
            className={`${MOVE_CLASS} w-9`}
          >
            <ChevronLeft className="size-4" />
          </button>
          <button type="button" onClick={onToday} className={`${MOVE_CLASS} px-3`}>
            오늘
          </button>
          <button
            type="button"
            aria-label="다음 달"
            onClick={() => onMove(1)}
            className={`${MOVE_CLASS} w-9`}
          >
            <ChevronRight className="size-4" />
          </button>
        </div>
      </div>
      <button
        type="button"
        onClick={onCreate}
        className="h-9 cursor-pointer max-sm:w-full rounded-(--radius-sm) bg-(--bg-strong) px-3.5 text-(length:--fs-body-sub) leading-5.5 font-medium text-(--text-inverse)"
      >
        + 일정 등록
      </button>
    </header>
  );
}

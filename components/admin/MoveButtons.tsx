import { ChevronDown, ChevronUp } from 'lucide-react';

import type { MoveDirection } from './setting-order';

type MoveButtonsProps = {
  name: string;
  isFirst: boolean;
  isLast: boolean;
  onMove: (direction: MoveDirection) => void;
};

const BUTTON_CLASS =
  'flex h-4 w-5 cursor-pointer items-center justify-center text-(--text-sub) disabled:cursor-default disabled:opacity-30';

export function MoveButtons({ name, isFirst, isLast, onMove }: MoveButtonsProps) {
  return (
    <span className="flex flex-col">
      <button
        type="button"
        aria-label={`${name} 위로 옮기기`}
        disabled={isFirst}
        onClick={() => onMove(-1)}
        className={BUTTON_CLASS}
      >
        <ChevronUp className="size-3.5" />
      </button>
      <button
        type="button"
        aria-label={`${name} 아래로 옮기기`}
        disabled={isLast}
        onClick={() => onMove(1)}
        className={BUTTON_CLASS}
      >
        <ChevronDown className="size-3.5" />
      </button>
    </span>
  );
}

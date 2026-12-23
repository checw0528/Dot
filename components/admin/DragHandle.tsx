import { GripVertical } from 'lucide-react';

import type { DragHandleProps as HandleEvents } from './useDragSort';

type DragHandleProps = HandleEvents & { name: string };

export function DragHandle({ name, ...events }: DragHandleProps) {
  return (
    <button
      type="button"
      aria-label={`${name} 순서 바꾸기. 끌거나 위아래 화살표 키를 누르세요`}
      className="flex size-8 shrink-0 cursor-grab touch-none items-center justify-center rounded-lg text-(--text-muted) hover:bg-(--bg-sub) active:cursor-grabbing"
      {...events}
    >
      <GripVertical className="size-4" />
    </button>
  );
}

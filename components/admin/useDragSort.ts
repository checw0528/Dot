import { useRef, useState } from 'react';

import type { KeyboardEvent, PointerEvent } from 'react';

type Drag = { id: number; fromIndex: number; toIndex: number; offset: number; height: number };

const EDGE_PX = 40; // 목록 끝에 이만큼 가까워지면 스크롤한다
const SCROLL_STEP_PX = 12;

// 손잡이를 잡고 끌어서 순서를 바꾼다 (터치·마우스). 키보드는 손잡이에서 위아래 화살표로 옮긴다
export function useDragSort<List extends HTMLElement>(
  ids: number[],
  onMove: (id: number, toIndex: number) => void,
) {
  const listRef = useRef<List>(null);
  const startRef = useRef(0); // 처음 잡은 위치 (목록 안쪽 기준)
  const [drag, setDrag] = useState<Drag | null>(null);

  const getPointerY = (event: PointerEvent, list: HTMLElement) =>
    event.clientY - list.getBoundingClientRect().top + list.scrollTop;

  const getHandleProps = (id: number) => {
    const index = ids.indexOf(id);
    return {
      onPointerDown: (event: PointerEvent<HTMLButtonElement>) => {
        const list = listRef.current;
        const row = list?.children[index];
        if (!list || !(row instanceof HTMLElement) || event.button !== 0) return;
        event.currentTarget.setPointerCapture(event.pointerId);
        startRef.current = getPointerY(event, list);
        setDrag({ id, fromIndex: index, toIndex: index, offset: 0, height: row.offsetHeight });
      },
      onPointerMove: (event: PointerEvent) => {
        const list = listRef.current;
        if (!list || drag?.id !== id) return;
        const { top, bottom } = list.getBoundingClientRect();
        if (event.clientY < top + EDGE_PX) list.scrollTop -= SCROLL_STEP_PX;
        if (event.clientY > bottom - EDGE_PX) list.scrollTop += SCROLL_STEP_PX;

        const offset = getPointerY(event, list) - startRef.current;
        const dragged = list.children[index];
        if (!(dragged instanceof HTMLElement)) return;
        // offsetTop은 끌면서 밀린 만큼(transform)이 빠진 원래 자리라서 기준으로 삼기 좋다.
        // 끄는 줄의 앞쪽 끝이 다른 줄의 가운데를 넘으면 자리를 바꾼다
        const draggedTop = dragged.offsetTop + offset;
        const edge = offset < 0 ? draggedTop : draggedTop + dragged.offsetHeight;
        const toIndex = [...list.children].filter(
          (row, i) =>
            i !== index &&
            row instanceof HTMLElement &&
            row.offsetTop + row.offsetHeight / 2 < edge,
        ).length;
        setDrag({ ...drag, toIndex, offset });
      },
      onPointerUp: () => {
        if (drag?.id === id && drag.toIndex !== drag.fromIndex) onMove(id, drag.toIndex);
        setDrag(null);
      },
      onPointerCancel: () => setDrag(null),
      onKeyDown: (event: KeyboardEvent) => {
        const toIndex = { ArrowUp: index - 1, ArrowDown: index + 1 }[event.key];
        if (toIndex === undefined) return;
        event.preventDefault();
        if (toIndex >= 0 && toIndex < ids.length) onMove(id, toIndex);
      },
    };
  };

  // 끄는 줄은 손가락을 따라가고, 사이에 있는 줄은 자리를 비켜 준다
  const getRowStyle = (id: number) => {
    if (!drag) return undefined;
    if (id === drag.id) {
      return {
        transform: `translateY(${drag.offset}px)`,
        zIndex: 1,
        position: 'relative' as const,
      };
    }
    const index = ids.indexOf(id);
    const isPassedDown = index > drag.fromIndex && index <= drag.toIndex;
    const isPassedUp = index < drag.fromIndex && index >= drag.toIndex;
    if (!isPassedDown && !isPassedUp) return undefined;
    return { transform: `translateY(${isPassedDown ? -drag.height : drag.height}px)` };
  };

  return { listRef, draggingId: drag?.id ?? null, getHandleProps, getRowStyle };
}

export type DragHandleProps = ReturnType<ReturnType<typeof useDragSort>['getHandleProps']>;

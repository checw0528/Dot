import { useState } from 'react';

import { applyChanges, getMovedItems } from './setting-order';

import type { MoveDirection } from './setting-order';

type Item = { id: number; name: string; sortOrder: number };

// 고쳤지만 아직 저장하지 않은 항목을 모아 둔다. 카테고리·작업 유형·도구가 같이 쓴다
export function useSettingChanges<T extends Item>(savedItems: T[]) {
  const [edited, setEdited] = useState<T[]>([]);

  const items = applyChanges(savedItems, edited);
  // 원래 값으로 되돌린 항목은 고친 것으로 치지 않는다
  const changed = items.filter((item) => {
    const saved = savedItems.find(({ id }) => id === item.id);
    return JSON.stringify(saved) !== JSON.stringify(item);
  });

  const change = (nextItems: T[]) => {
    const nextIds = nextItems.map(({ id }) => id);
    setEdited((prev) => [...prev.filter(({ id }) => !nextIds.includes(id)), ...nextItems]);
  };

  return {
    items,
    changed,
    change: (item: T) => change([item]),
    move: (id: number, direction: MoveDirection, visibleItems: T[] = items) =>
      change(getMovedItems(items, visibleItems, id, direction)),
    reset: () => setEdited([]),
  };
}

import { useState } from 'react';

import { byOrder, getMovedItems } from './setting-order';

type Item = { id: number; name: string; sortOrder: number };

// 추가·수정·삭제했지만 아직 저장하지 않은 내용을 모아 둔다. 카테고리·작업 유형·도구가 같이 쓴다.
// 새 항목은 저장하기 전까지 음수 id를 쓴다
export function useSettingChanges<T extends Item>(savedItems: T[]) {
  const [newItems, setNewItems] = useState<T[]>([]);
  const [edited, setEdited] = useState<T[]>([]);
  const [removedIds, setRemovedIds] = useState<number[]>([]);

  const items = [...savedItems.filter(({ id }) => !removedIds.includes(id)), ...newItems]
    .map((item) => edited.find(({ id }) => id === item.id) ?? item)
    .sort(byOrder);
  const added = items.filter(({ id }) => id < 0);
  // 원래 값으로 되돌린 항목은 고친 것으로 치지 않는다
  const changed = items.filter((item) => {
    const saved = savedItems.find(({ id }) => id === item.id);
    return saved !== undefined && JSON.stringify(saved) !== JSON.stringify(item);
  });
  const removed = savedItems.filter(({ id }) => removedIds.includes(id));

  const changeItems = (nextItems: T[]) => {
    const nextIds = nextItems.map(({ id }) => id);
    setEdited((prev) => [...prev.filter(({ id }) => !nextIds.includes(id)), ...nextItems]);
  };

  return {
    items,
    changeSet: { removed, changed, added },
    unsavedIds: [...added, ...changed].map(({ id }) => id),
    count: added.length + changed.length + removed.length,
    add: (item: Omit<T, 'id' | 'sortOrder'>) => {
      const id = Math.min(0, ...newItems.map((newItem) => newItem.id)) - 1;
      const sortOrder = Math.max(0, ...items.map((other) => other.sortOrder)) + 1;
      setNewItems((prev) => [...prev, { ...item, id, sortOrder } as T]); // 뺐던 두 값을 다시 채웠다
    },
    change: (item: T) => changeItems([item]),
    move: (id: number, toIndex: number, visibleItems: T[] = items) =>
      changeItems(getMovedItems(items, visibleItems, id, toIndex)),
    remove: (id: number) => {
      setEdited((prev) => prev.filter((item) => item.id !== id));
      if (id < 0) setNewItems((prev) => prev.filter((item) => item.id !== id));
      else setRemovedIds((prev) => [...prev, id]);
    },
    // 저장에 성공한 것만 지운다. 넘기지 않으면 모두 되돌린다
    clear: (ids?: number[]) => {
      const isKept = (id: number) => ids !== undefined && !ids.includes(id);
      setNewItems((prev) => prev.filter(({ id }) => isKept(id)));
      setEdited((prev) => prev.filter(({ id }) => isKept(id)));
      setRemovedIds((prev) => prev.filter(isKept));
    },
  };
}

export type SettingChanges<T extends Item> = ReturnType<typeof useSettingChanges<T>>;

type Ordered = { id: number; sortOrder: number };

export type MoveDirection = -1 | 1; // -1은 위로, 1은 아래로

export const byOrder = (a: Ordered, b: Ordered) => a.sortOrder - b.sortOrder || a.id - b.id;

// 고친 값을 덮어쓴 뒤 순서대로 늘어놓는다. 그사이 삭제된 항목의 고친 값은 버린다
export function applyChanges<Item extends Ordered>(items: Item[], changed: Item[]): Item[] {
  return items.map((item) => changed.find(({ id }) => id === item.id) ?? item).sort(byOrder);
}

// 화면에 보이는 두 항목의 자리를 바꾸고, 순서가 달라진 항목만 돌려준다.
// 보통은 두 항목의 순서 값만 맞바꾸고, 값이 같으면 전체 순서를 1부터 다시 매긴다
export function getMovedItems<Item extends Ordered>(
  allItems: Item[],
  visibleItems: Item[],
  id: number,
  direction: MoveDirection,
): Item[] {
  const index = visibleItems.findIndex((item) => item.id === id);
  const item = visibleItems[index];
  const neighbor = visibleItems[index + direction];
  if (!item || !neighbor) return [];

  if (item.sortOrder !== neighbor.sortOrder) {
    return [
      { ...item, sortOrder: neighbor.sortOrder },
      { ...neighbor, sortOrder: item.sortOrder },
    ];
  }

  const swapped = [...allItems].sort(byOrder).map((other) => {
    if (other.id === item.id) return neighbor;
    return other.id === neighbor.id ? item : other;
  });
  return swapped
    .map((other, i) => ({ ...other, sortOrder: i + 1 }))
    .filter((other) => allItems.find(({ id }) => id === other.id)?.sortOrder !== other.sortOrder);
}

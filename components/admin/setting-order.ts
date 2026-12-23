type Ordered = { id: number; sortOrder: number };

export const byOrder = (a: Ordered, b: Ordered) =>
  a.sortOrder - b.sortOrder || Math.abs(a.id) - Math.abs(b.id);

// 화면에 보이는 항목 하나를 toIndex 자리로 옮기고, 순서 값이 달라진 항목만 돌려준다.
// 보통은 보이는 항목들의 순서 값만 다시 나누고, 같은 값이 섞여 있으면 전체를 1부터 다시 매긴다
export function getMovedItems<Item extends Ordered>(
  allItems: Item[],
  visibleItems: Item[],
  id: number,
  toIndex: number,
): Item[] {
  const item = visibleItems.find((visible) => visible.id === id);
  if (!item) return [];
  const moved = visibleItems.filter((visible) => visible.id !== id);
  moved.splice(toIndex, 0, item);

  const slots = visibleItems.map(({ sortOrder }) => sortOrder).sort((a, b) => a - b);
  const isUnique = new Set(allItems.map(({ sortOrder }) => sortOrder)).size === allItems.length;
  let ordered = moved.map((other, i) => ({ ...other, sortOrder: slots[i] }));
  if (!isUnique) {
    const visibleIds = new Set(visibleItems.map((visible) => visible.id));
    let next = 0;
    ordered = [...allItems]
      .sort(byOrder)
      .map((other) => (visibleIds.has(other.id) ? moved[next++] : other))
      .map((other, i) => ({ ...other, sortOrder: i + 1 }));
  }
  return ordered.filter(
    (other) => allItems.find((saved) => saved.id === other.id)?.sortOrder !== other.sortOrder,
  );
}

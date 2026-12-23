import type { NamedItem } from './types';

type ToolFieldChipsProps = {
  categories: NamedItem[];
  selectedIds: number[];
  onChange: (selectedIds: number[]) => void;
};

export function ToolFieldChips({ categories, selectedIds, onChange }: ToolFieldChipsProps) {
  const handleClick = (id: number) => {
    onChange(
      selectedIds.includes(id)
        ? selectedIds.filter((selected) => selected !== id)
        : [...selectedIds, id],
    );
  };

  return (
    <div className="col-span-4 flex flex-wrap gap-1">
      {categories.map(({ id, name }) => (
        <button
          key={id}
          type="button"
          aria-pressed={selectedIds.includes(id)}
          onClick={() => handleClick(id)}
          className="h-5 cursor-pointer rounded-lg border border-(--border-default) bg-(--bg-default) px-(--space-xs) text-(--text-sub) aria-pressed:border-(--bg-charcoal) aria-pressed:bg-(--bg-charcoal) aria-pressed:text-(--text-inverse)"
        >
          {name}
        </button>
      ))}
    </div>
  );
}

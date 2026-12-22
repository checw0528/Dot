import { X } from 'lucide-react';

type NumberedListProps = {
  title: string;
  items: { name: string; note?: string }[];
  onDelete: () => void;
};

export function NumberedList({ title, items, onDelete }: NumberedListProps) {
  return (
    <section className="flex flex-col gap-3 p-5 max-md:px-0">
      <header className="flex items-center justify-between">
        <h3 className="text-(length:--fs-body) leading-5.5 font-bold">{title}</h3>
        <p className="text-(length:--fs-caption) leading-4 font-medium text-(--text-sub)">
          {items.length}개
        </p>
      </header>
      <ol className="flex flex-col gap-1">
        {items.map(({ name, note }, i) => (
          <li
            key={name}
            className="flex h-10.5 items-center gap-(--space-xs) rounded-lg border border-(--border-default) px-3 text-(length:--fs-caption) leading-4 font-medium"
          >
            <span className="w-6 text-center">{String(i + 1).padStart(2, '0')}</span>
            <span className="text-(length:--fs-body-sub) leading-4.5 font-bold">{name}</span>
            <span className="ml-auto text-(--text-muted)">{note}</span>
            <button
              type="button"
              aria-label={`${name} 삭제`}
              onClick={onDelete}
              className="flex size-6 cursor-pointer items-center justify-center text-(--text-muted) hover:text-(--point-error)"
            >
              <X className="size-3.5" />
            </button>
          </li>
        ))}
      </ol>
    </section>
  );
}

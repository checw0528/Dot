'use client';

import { useState } from 'react';
import { Plus, X } from 'lucide-react';

import { MoveButtons } from './MoveButtons';
import { NewSettingForm } from './NewSettingForm';
import { MAX_SETTING_NAME_LENGTH } from './schemas';
import { SettingNameInput } from './SettingNameInput';

import type { MoveDirection } from './setting-order';
import type { Setting, SettingTarget } from './types';

type NumberedListProps = {
  title: string;
  target: SettingTarget;
  items: Setting[]; // 고친 내용이 있으면 고친 값
  changedItems: Setting[];
  getNote?: (item: Setting) => string;
  onChange: (item: Setting) => void;
  onMove: (id: number, direction: MoveDirection) => void;
  onDelete: (item: Setting) => void;
};

export function NumberedList({
  title,
  target,
  items,
  changedItems,
  getNote,
  onChange,
  onMove,
  onDelete,
}: NumberedListProps) {
  const [isAdding, setIsAdding] = useState(false);

  return (
    <section className="flex flex-col gap-3 p-5 max-md:px-0">
      <header className="flex items-center justify-between text-(length:--fs-caption) leading-4 font-medium">
        <h3 className="text-(length:--fs-body) leading-5.5 font-bold">
          {title}{' '}
          <span className="text-(length:--fs-caption) font-medium text-(--text-sub)">
            {items.length}개
          </span>
        </h3>
        <button
          type="button"
          aria-expanded={isAdding}
          onClick={() => setIsAdding((prev) => !prev)}
          className="flex h-7 cursor-pointer items-center gap-1 rounded-lg bg-(--bg-charcoal) px-3 text-(--text-inverse)"
        >
          <Plus className="size-4" />
          {title} 추가
        </button>
      </header>
      <ol className="flex flex-col gap-1">
        {items.map((item, i) => (
          <li
            key={item.id}
            className="flex h-10.5 items-center gap-(--space-xs) rounded-lg border border-(--border-default) px-3 text-(length:--fs-caption) leading-4 font-medium"
          >
            <MoveButtons
              name={item.name}
              isFirst={i === 0}
              isLast={i === items.length - 1}
              onMove={(direction) => onMove(item.id, direction)}
            />
            <span className="w-6 text-center">{String(i + 1).padStart(2, '0')}</span>
            <SettingNameInput
              id={i + 1}
              name={item.name}
              maxLength={MAX_SETTING_NAME_LENGTH}
              isChanged={changedItems.some(({ id }) => id === item.id)}
              onChange={(name) => onChange({ ...item, name })}
            />
            <span className="shrink-0 text-(--text-muted)">{getNote?.(item)}</span>
            <button
              type="button"
              aria-label={`${item.name} 삭제`}
              onClick={() => onDelete(item)}
              className="flex size-6 shrink-0 cursor-pointer items-center justify-center text-(--text-muted) hover:text-(--point-error)"
            >
              <X className="size-3.5" />
            </button>
          </li>
        ))}
      </ol>
      {isAdding && (
        <NewSettingForm
          target={target}
          existingNames={items.map(({ name }) => name)}
          onClose={() => setIsAdding(false)}
        />
      )}
    </section>
  );
}

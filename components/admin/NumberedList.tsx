'use client';

import { useState } from 'react';
import { clsx } from 'clsx';
import { Plus, X } from 'lucide-react';

import { DragHandle } from './DragHandle';
import { NewSettingForm } from './NewSettingForm';
import { MAX_SETTING_NAME_LENGTH } from './schemas';
import { SettingNameInput } from './SettingNameInput';
import { useDragSort } from './useDragSort';

import type { Setting } from './types';
import type { SettingChanges } from './useSettingChanges';

type NumberedListProps = {
  title: string;
  changes: SettingChanges<Setting>;
  getNote?: (item: Setting) => string;
  onDelete: (item: Setting) => void;
};

export function NumberedList({ title, changes, getNote, onDelete }: NumberedListProps) {
  const { items, unsavedIds } = changes;
  const [isAdding, setIsAdding] = useState(false);
  const { listRef, draggingId, getHandleProps, getRowStyle } = useDragSort<HTMLOListElement>(
    items.map(({ id }) => id),
    changes.move,
  );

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
      <ol ref={listRef} className="flex flex-col">
        {items.map((item, i) => (
          <li key={item.id} style={getRowStyle(item.id)} className="pb-1">
            <div
              className={clsx(
                'flex h-10.5 items-center gap-1 rounded-lg border border-(--border-default) bg-(--bg-default) pr-3 pl-1 text-(length:--fs-caption) leading-4 font-medium',
                draggingId === item.id && 'shadow-lg',
              )}
            >
              <DragHandle name={item.name} {...getHandleProps(item.id)} />
              <span className="w-6 text-center">{String(i + 1).padStart(2, '0')}</span>
              <SettingNameInput
                label={`${title} ${i + 1}번 이름`}
                name={item.name}
                maxLength={MAX_SETTING_NAME_LENGTH}
                isUnsaved={unsavedIds.includes(item.id)}
                onChange={(name) => changes.change({ ...item, name })}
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
            </div>
          </li>
        ))}
      </ol>
      {isAdding && (
        <NewSettingForm
          existingItems={items}
          onAdd={changes.add}
          onClose={() => setIsAdding(false)}
        />
      )}
    </section>
  );
}

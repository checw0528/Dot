'use client';

import { useEffect, useRef, useState } from 'react';
import { Plus } from 'lucide-react';

import { NewToolForm } from './NewToolForm';
import { ToolRow } from './ToolRow';

import type { Tool } from './types';

type ToolManagerProps = {
  tools: Tool[];
  fields: string[];
  onAdd: (name: string, fields: string[]) => void;
  onDelete: (tool: Tool) => void;
};

const ALL_FIELD = '전체 공용 도구';

export function ToolManager({ tools, fields, onAdd, onDelete }: ToolManagerProps) {
  const [activeField, setActiveField] = useState(fields[0]);
  const [isAdding, setIsAdding] = useState(false);
  const [lastAddedName, setLastAddedName] = useState('');
  const listRef = useRef<HTMLUListElement>(null);

  // 도구를 추가하면 목록 맨 아래의 새 도구가 보이도록 스크롤한다
  useEffect(() => {
    if (lastAddedName) listRef.current?.scrollTo({ top: listRef.current.scrollHeight });
  }, [lastAddedName]);

  const getToolsByField = (field: string) =>
    field === ALL_FIELD ? tools : tools.filter((tool) => tool.fields.includes(field));
  const visibleTools = getToolsByField(activeField);

  const handleAdd = (name: string, selectedFields: string[]) => {
    onAdd(name, selectedFields);
    if (!selectedFields.includes(activeField)) setActiveField(ALL_FIELD);
    setLastAddedName(name);
    setIsAdding(false);
  };

  return (
    <section className="flex flex-col gap-3 border-t border-(--border-default) p-5 text-(length:--fs-caption) leading-4 font-medium max-md:px-0">
      <header className="flex flex-wrap items-center justify-between gap-(--space-xs)">
        <h2 className="text-(length:--fs-h3) leading-7 font-medium">
          사용 도구 관리 (분야별 기본 도구)
        </h2>
        <button
          type="button"
          aria-expanded={isAdding}
          onClick={() => setIsAdding((prev) => !prev)}
          className="flex h-7 cursor-pointer items-center gap-1 rounded-lg bg-(--bg-charcoal) px-3 text-(--text-inverse)"
        >
          <Plus className="size-4" />
          도구 추가
        </button>
      </header>

      <div className="flex flex-wrap gap-1 border-b border-(--border-default) pb-(--space-xs)">
        {[...fields, ALL_FIELD].map((field) => (
          <button
            key={field}
            type="button"
            aria-pressed={field === activeField}
            onClick={() => setActiveField(field)}
            className="h-7 cursor-pointer rounded-(--radius-pill) bg-(--bg-sub) px-3 text-(--text-sub) aria-pressed:bg-(--bg-strong) aria-pressed:text-(--text-inverse)"
          >
            {field} ({getToolsByField(field).length})
          </button>
        ))}
      </div>

      <div className="overflow-x-auto rounded-lg border border-(--border-default)">
        <div className="relative min-w-225">
          <div className="grid grid-cols-12 items-center gap-(--space-xs) bg-(--bg-sub) px-(--space-sm) py-(--space-xs)">
            <span>순서</span>
            <span className="col-span-3">도구명</span>
            <span className="col-span-4">소속 분야 (다중 선택)</span>
            <span className="col-span-2">상태</span>
            <span className="col-span-2 text-right">관리</span>
          </div>
          <ul
            ref={listRef}
            tabIndex={0}
            aria-label={`${activeField} 도구 목록`}
            className="max-h-121 overflow-y-auto"
          >
            {visibleTools.map((tool, i) => (
              <ToolRow
                key={tool.id}
                order={i + 1}
                tool={tool}
                fields={fields}
                onDelete={onDelete}
              />
            ))}
          </ul>
          {isAdding && (
            <NewToolForm
              key={activeField}
              order={visibleTools.length + 1}
              fields={fields}
              defaultFields={activeField === ALL_FIELD ? [] : [activeField]}
              existingNames={tools.map((tool) => tool.name)}
              onAdd={handleAdd}
              onClose={() => setIsAdding(false)}
            />
          )}
        </div>
      </div>
    </section>
  );
}

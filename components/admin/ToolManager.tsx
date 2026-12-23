'use client';

import { useEffect, useRef, useState } from 'react';
import { clsx } from 'clsx';
import { Plus } from 'lucide-react';

import { useAdminToast } from './AdminToastProvider';
import { NewToolForm } from './NewToolForm';
import { ToolRow } from './ToolRow';

import type { ActionResult } from '@/components/auth/types';
import type { MoveDirection } from './setting-order';
import type { NamedItem, Tool } from './types';

type ToolManagerProps = {
  savedTools: Tool[];
  tools: Tool[]; // 고친 내용이 있으면 고친 값
  changedTools: Tool[];
  categories: NamedItem[];
  onAdd: (name: string, categoryIds: number[]) => Promise<ActionResult>;
  onChange: (tool: Tool) => void;
  onMove: (id: number, direction: MoveDirection, visibleTools: Tool[]) => void;
  onDelete: (tool: Tool) => void;
};

const ALL_TAB: NamedItem = { id: 0, name: '전체 공용 도구' };

export function ToolManager({
  savedTools,
  tools,
  changedTools,
  categories,
  onAdd,
  onChange,
  onMove,
  onDelete,
}: ToolManagerProps) {
  const [activeTab, setActiveTab] = useState(categories[0] ?? ALL_TAB);
  const [isAdding, setIsAdding] = useState(false);
  const [lastAddedName, setLastAddedName] = useState('');
  const listRef = useRef<HTMLUListElement>(null);
  const showToast = useAdminToast();

  // 도구를 추가하면 목록 맨 아래의 새 도구가 보이도록 스크롤한다
  useEffect(() => {
    if (lastAddedName) listRef.current?.scrollTo({ top: listRef.current.scrollHeight });
  }, [lastAddedName]);

  // 분야를 바꿔도 저장하기 전에는 원래 탭에 남겨 둔다
  const getToolsByTab = (tab: NamedItem) =>
    tools.filter(
      ({ id }) =>
        tab.id === ALL_TAB.id ||
        savedTools.find((saved) => saved.id === id)?.categoryIds.includes(tab.id),
    );
  const visibleTools = getToolsByTab(activeTab);

  const handleAdd = async (name: string, categoryIds: number[]) => {
    const result = await onAdd(name, categoryIds);
    if (result.ok) {
      if (!categoryIds.includes(activeTab.id)) setActiveTab(ALL_TAB);
      setLastAddedName(name);
      setIsAdding(false);
      showToast(`${name} 도구를 추가했어요.`);
    }
    return result;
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
        {[...categories, ALL_TAB].map((tab) => (
          <button
            key={tab.id}
            type="button"
            aria-pressed={tab.id === activeTab.id}
            onClick={() => setActiveTab(tab)}
            className="h-7 cursor-pointer rounded-(--radius-pill) bg-(--bg-sub) px-3 text-(--text-sub) aria-pressed:bg-(--bg-strong) aria-pressed:text-(--text-inverse)"
          >
            {tab.name} ({getToolsByTab(tab).length})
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
            aria-label={`${activeTab.name} 도구 목록`}
            className={clsx('max-h-121 overflow-y-auto', isAdding && 'pb-20')}
          >
            {visibleTools.map((tool, i) => (
              <ToolRow
                key={tool.id}
                order={i + 1}
                isLast={i === visibleTools.length - 1}
                tool={tool}
                isChanged={changedTools.some(({ id }) => id === tool.id)}
                categories={categories}
                onChange={onChange}
                onMove={(direction) => onMove(tool.id, direction, visibleTools)}
                onDelete={() => onDelete(tool)}
              />
            ))}
          </ul>
          {isAdding && (
            <NewToolForm
              key={activeTab.id}
              order={visibleTools.length + 1}
              categories={categories}
              defaultCategoryIds={activeTab.id === ALL_TAB.id ? [] : [activeTab.id]}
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

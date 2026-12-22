'use client';

import { useState } from 'react';
import { Save } from 'lucide-react';

import { AdminPageHeader } from './AdminPageHeader';
import { DeleteBlockedModal } from './DeleteBlockedModal';
import { MOCK_CATEGORIES, MOCK_POST_TYPES, MOCK_TOOLS } from './mock-data';
import { NumberedList } from './NumberedList';
import { ToolManager } from './ToolManager';

import type { DeleteTarget, Tool } from './types';

export function CategoryManager() {
  const [deleteTarget, setDeleteTarget] = useState<DeleteTarget | null>(null);
  const [tools, setTools] = useState(MOCK_TOOLS);

  const handleToolAdd = (name: string, fields: string[]) => {
    setTools((prev) => [...prev, { id: name, name, fields }]);
  };

  // 방금 추가한 도구는 쓰는 게시글이 없으므로 바로 지우고, 원래 있던 도구는 안내창을 띄운다
  const handleToolDelete = (tool: Tool) => {
    if (MOCK_TOOLS.some(({ id }) => id === tool.id)) {
      setDeleteTarget('tool');
      return;
    }
    setTools((prev) => prev.filter(({ id }) => id !== tool.id));
  };

  return (
    <main className="mx-auto flex w-full max-w-298.5 flex-col gap-5 px-(--page-padding-x) pt-10 pb-(--space-xl)">
      <AdminPageHeader
        description="카테고리(5종), 작업 유형(3종) 및 분야별 기본 사용 도구를 관리하고 글쓰기 화면에 즉시 반영해요."
        isCategoryPage
      />

      <div className="flex flex-wrap items-center justify-between gap-(--space-xs)">
        <h2 className="text-(length:--fs-h3) leading-7 font-medium">
          카테고리 · 작업 유형 · 도구 관리
        </h2>
        <div className="flex flex-wrap items-center gap-(--space-xs) text-(length:--fs-caption)">
          <p className="leading-4.5 text-(--text-sub)">
            분야별 기본 도구는 글쓰기 화면에 즉시 반영돼요.
          </p>
          <button
            type="button"
            className="flex h-7 cursor-pointer items-center gap-1.5 rounded-lg bg-(--bg-strong) px-3.5 leading-4 font-medium text-(--text-inverse)"
          >
            <Save className="size-4" />
            변경사항 저장
          </button>
        </div>
      </div>

      <div className="grid gap-(--space-sm) md:grid-cols-2">
        <NumberedList
          title="카테고리"
          items={MOCK_CATEGORIES.map((name) => ({
            name,
            note: `기본 도구 ${tools.filter((tool) => tool.fields.includes(name)).length}개`,
          }))}
          onDelete={() => setDeleteTarget('category')}
        />
        <NumberedList
          title="작업 유형"
          items={MOCK_POST_TYPES.map((name) => ({ name }))}
          onDelete={() => setDeleteTarget('postType')}
        />
      </div>

      <ToolManager
        tools={tools}
        fields={MOCK_CATEGORIES}
        onAdd={handleToolAdd}
        onDelete={handleToolDelete}
      />

      {deleteTarget && (
        <DeleteBlockedModal target={deleteTarget} onClose={() => setDeleteTarget(null)} />
      )}
    </main>
  );
}

'use client';

import { useState, useTransition } from 'react';
import { Save } from 'lucide-react';

import { FieldError } from '@/components/auth/FieldError';

import { AdminPageHeader } from './AdminPageHeader';
import { useAdminToast } from './AdminToastProvider';
import { addTool, saveTools } from './category-actions';
import { DeleteSettingFlow } from './DeleteSettingFlow';
import { NumberedList } from './NumberedList';
import { ToolManager } from './ToolManager';

import type { DeleteRequest } from './DeleteSettingFlow';
import type { NamedItem, Tool } from './types';

type CategoryManagerProps = {
  categories: NamedItem[];
  workTypes: NamedItem[];
  tools: Tool[];
};

export function CategoryManager({ categories, workTypes, tools }: CategoryManagerProps) {
  const [changedTools, setChangedTools] = useState<Tool[]>([]); // 고쳤지만 아직 저장하지 않은 도구
  const [deleteRequest, setDeleteRequest] = useState<DeleteRequest | null>(null);
  const [saveError, setSaveError] = useState('');
  const [isSaving, startSaving] = useTransition();
  const showToast = useAdminToast();

  const handleToolChange = (tool: Tool) => {
    setSaveError('');
    setChangedTools((prev) => [...prev.filter(({ id }) => id !== tool.id), tool]);
  };

  const handleToolAdd = (name: string, categoryIds: number[]) => {
    const sortOrder = Math.max(0, ...tools.map((tool) => tool.sortOrder)) + 1;
    return addTool({ name, categoryIds, isActive: true, sortOrder });
  };

  const handleSave = () => {
    setSaveError('');
    startSaving(async () => {
      const result = await saveTools(changedTools);
      if (result.ok) {
        setChangedTools([]);
        showToast('변경사항을 저장했어요.');
      } else {
        setSaveError(result.message);
      }
    });
  };

  return (
    <main className="mx-auto flex w-full max-w-298.5 flex-col gap-5 px-(--page-padding-x) pt-10 pb-(--space-xl)">
      <AdminPageHeader
        description={`카테고리(${categories.length}종), 작업 유형(${workTypes.length}종) 및 분야별 기본 사용 도구를 관리하고 글쓰기 화면에 즉시 반영해요.`}
        isCategoryPage
      />

      <div className="flex flex-wrap items-center justify-between gap-(--space-xs)">
        <h2 className="text-(length:--fs-h3) leading-7 font-medium">
          카테고리 · 작업 유형 · 도구 관리
        </h2>
        <div className="flex flex-wrap items-center gap-(--space-xs) text-(length:--fs-caption)">
          <p className="leading-4.5 text-(--text-sub)">
            {changedTools.length > 0
              ? `저장하지 않은 도구가 ${changedTools.length}개 있어요.`
              : '분야별 기본 도구는 글쓰기 화면에 즉시 반영돼요.'}
          </p>
          <button
            type="button"
            onClick={handleSave}
            disabled={changedTools.length === 0 || isSaving}
            className="flex h-7 cursor-pointer items-center gap-1.5 rounded-lg bg-(--bg-strong) px-3.5 leading-4 font-medium text-(--text-inverse) disabled:cursor-default disabled:opacity-60"
          >
            <Save className="size-4" />
            {isSaving ? '저장하는 중이에요' : '변경사항 저장'}
          </button>
        </div>
      </div>
      <FieldError id="tool-save-error" message={saveError} />

      <div className="grid gap-(--space-sm) md:grid-cols-2">
        <NumberedList
          title="카테고리"
          items={categories}
          getNote={({ id }) =>
            `기본 도구 ${tools.filter((tool) => tool.categoryIds.includes(id)).length}개`
          }
          onDelete={(item) => setDeleteRequest({ target: 'category', item })}
        />
        <NumberedList
          title="작업 유형"
          items={workTypes}
          onDelete={(item) => setDeleteRequest({ target: 'workType', item })}
        />
      </div>

      <ToolManager
        tools={tools}
        changedTools={changedTools}
        categories={categories}
        onAdd={handleToolAdd}
        onChange={handleToolChange}
        onDelete={(item) => setDeleteRequest({ target: 'tool', item })}
      />

      {deleteRequest && (
        <DeleteSettingFlow request={deleteRequest} onClose={() => setDeleteRequest(null)} />
      )}
    </main>
  );
}

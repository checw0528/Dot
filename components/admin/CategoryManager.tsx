'use client';

import { useState, useTransition } from 'react';
import { Save } from 'lucide-react';

import { FieldError } from '@/components/auth/FieldError';

import { AdminPageHeader } from './AdminPageHeader';
import { useAdminToast } from './AdminToastProvider';
import { addTool, saveSettings, saveTools } from './category-actions';
import { DeleteSettingFlow } from './DeleteSettingFlow';
import { NumberedList } from './NumberedList';
import { ToolManager } from './ToolManager';
import { useSettingChanges } from './useSettingChanges';

import type { DeleteRequest } from './DeleteSettingFlow';
import type { ActionResult } from '@/components/auth/types';
import type { Setting, Tool } from './types';

type CategoryManagerProps = {
  categories: Setting[];
  workTypes: Setting[];
  tools: Tool[];
};

const hasDuplicateName = (items: { name: string }[]) =>
  new Set(items.map(({ name }) => name.trim().toLowerCase())).size < items.length;

export function CategoryManager({ categories, workTypes, tools }: CategoryManagerProps) {
  const categoryChanges = useSettingChanges(categories);
  const workTypeChanges = useSettingChanges(workTypes);
  const toolChanges = useSettingChanges(tools);
  const [deleteRequest, setDeleteRequest] = useState<DeleteRequest | null>(null);
  const [saveError, setSaveError] = useState('');
  const [isSaving, startSaving] = useTransition();
  const showToast = useAdminToast();

  const groups = [categoryChanges, workTypeChanges, toolChanges];
  const changedCount = groups.reduce((sum, { changed }) => sum + changed.length, 0);

  const handleToolAdd = (name: string, categoryIds: number[]) => {
    const sortOrder = Math.max(0, ...tools.map((tool) => tool.sortOrder)) + 1;
    return addTool({ name, categoryIds, isActive: true, sortOrder });
  };

  const handleSave = () => {
    setSaveError('');
    if (groups.some(({ items }) => items.some(({ name }) => !name.trim()))) {
      setSaveError('비어 있는 이름이 있어요. 이름을 입력해 주세요.');
      return;
    }
    if (groups.some(({ items }) => hasDuplicateName(items))) {
      setSaveError('같은 이름이 있어요. 서로 다른 이름을 입력해 주세요.');
      return;
    }

    startSaving(async () => {
      const messages: string[] = [];
      const save = async (
        { changed, reset }: { changed: unknown[]; reset: () => void },
        action: () => Promise<ActionResult>,
      ) => {
        if (changed.length === 0) return;
        const result = await action();
        if (result.ok) reset();
        else messages.push(result.message);
      };
      await save(categoryChanges, () => saveSettings('category', categoryChanges.changed));
      await save(workTypeChanges, () => saveSettings('workType', workTypeChanges.changed));
      await save(toolChanges, () => saveTools(toolChanges.changed));

      if (messages.length > 0) setSaveError(messages.join('\n'));
      else showToast('변경사항을 저장했어요.');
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
            {changedCount > 0
              ? `저장하지 않은 항목이 ${changedCount}개 있어요.`
              : '이름과 순서를 바꾼 뒤 저장하면 글쓰기 화면에 반영돼요.'}
          </p>
          <button
            type="button"
            onClick={handleSave}
            disabled={changedCount === 0 || isSaving}
            className="flex h-7 cursor-pointer items-center gap-1.5 rounded-lg bg-(--bg-strong) px-3.5 leading-4 font-medium text-(--text-inverse) disabled:cursor-default disabled:opacity-60"
          >
            <Save className="size-4" />
            {isSaving ? '저장하는 중이에요' : '변경사항 저장'}
          </button>
        </div>
      </div>
      <FieldError id="tool-save-error" message={changedCount > 0 ? saveError : ''} />

      <div className="grid gap-(--space-sm) md:grid-cols-2">
        <NumberedList
          title="카테고리"
          target="category"
          items={categoryChanges.items}
          changedItems={categoryChanges.changed}
          getNote={({ id }) =>
            `기본 도구 ${tools.filter((tool) => tool.categoryIds.includes(id)).length}개`
          }
          onChange={categoryChanges.change}
          onMove={categoryChanges.move}
          onDelete={(item) => setDeleteRequest({ target: 'category', item })}
        />
        <NumberedList
          title="작업 유형"
          target="workType"
          items={workTypeChanges.items}
          changedItems={workTypeChanges.changed}
          onChange={workTypeChanges.change}
          onMove={workTypeChanges.move}
          onDelete={(item) => setDeleteRequest({ target: 'workType', item })}
        />
      </div>

      <ToolManager
        savedTools={tools}
        tools={toolChanges.items}
        changedTools={toolChanges.changed}
        categories={categories}
        onAdd={handleToolAdd}
        onChange={toolChanges.change}
        onMove={toolChanges.move}
        onDelete={(item) => setDeleteRequest({ target: 'tool', item })}
      />

      {deleteRequest && (
        <DeleteSettingFlow request={deleteRequest} onClose={() => setDeleteRequest(null)} />
      )}
    </main>
  );
}

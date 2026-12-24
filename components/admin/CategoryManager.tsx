'use client';

import { useState, useTransition } from 'react';

import { FieldError } from '@/components/auth/FieldError';
import { ConfirmDialog } from '@/components/common/ConfirmDialog';
import { useLeaveGuard } from '@/components/post/useLeaveGuard';

import { ROUTES } from '@/lib/routes';

import { AdminPageHeader } from './AdminPageHeader';
import { useAdminToast } from './AdminToastProvider';
import { saveCategorySettings } from './category-actions';
import { DeleteSettingFlow } from './DeleteSettingFlow';
import { NumberedList } from './NumberedList';
import { SettingSaveBar } from './SettingSaveBar';
import { ToolManager } from './ToolManager';
import { useSettingChanges } from './useSettingChanges';

import type { DeleteRequest } from './DeleteSettingFlow';
import type { Setting, Tool } from './types';

type CategoryManagerProps = {
  categories: Setting[];
  workTypes: Setting[];
  tools: Tool[];
};

const hasDuplicateName = (items: { name: string }[]) =>
  new Set(items.map(({ name }) => name.trim().toLowerCase())).size < items.length;

export function CategoryManager({ categories, workTypes, tools }: CategoryManagerProps) {
  const changes = {
    category: useSettingChanges(categories),
    workType: useSettingChanges(workTypes),
    tool: useSettingChanges(tools),
  };
  const [deleteRequest, setDeleteRequest] = useState<DeleteRequest | null>(null);
  const [leave, setLeave] = useState<(() => void) | null>(null);
  const [saveError, setSaveError] = useState('');
  const [isSaving, startSaving] = useTransition();
  const showToast = useAdminToast();

  const groups = [changes.category, changes.workType, changes.tool];
  const unsavedCount = groups.reduce((sum, { count }) => sum + count, 0);
  const allowLeave = useLeaveGuard(unsavedCount > 0, (next) => setLeave(() => next));

  const handleSave = () => {
    if (groups.some(({ items }) => items.some(({ name }) => !name.trim()))) {
      setSaveError('비어 있는 이름이 있어요. 이름을 입력해 주세요.');
      return;
    }
    if (groups.some(({ items }) => hasDuplicateName(items))) {
      setSaveError('같은 이름이 있어요. 서로 다른 이름을 입력해 주세요.');
      return;
    }

    setSaveError('');
    startSaving(async () => {
      const result = await saveCategorySettings({
        category: changes.category.changeSet,
        workType: changes.workType.changeSet,
        tool: changes.tool.changeSet,
      });
      // await 뒤의 상태 변경은 다시 감싸야 새로 불러온 목록과 한 번에 바뀐다
      startSaving(() => {
        if (!result.ok) {
          setSaveError(result.message);
          return;
        }
        changes.category.clear(result.savedIds.category);
        changes.workType.clear(result.savedIds.workType);
        changes.tool.clear(result.savedIds.tool);
        setSaveError(result.messages.join('\n'));
      });
      if (result.ok && result.messages.length === 0) showToast('변경사항을 저장했어요.');
    });
  };

  const handleDelete = (request: DeleteRequest) => {
    // 아직 저장하지 않은 새 항목은 묻지 않고 목록에서 뺀다
    if (request.item.id < 0) changes[request.target].remove(request.item.id);
    else setDeleteRequest(request);
  };

  return (
    <main className="mx-auto flex w-full max-w-298.5 flex-col gap-5 px-(--page-padding-x) pt-10 pb-(--space-xl)">
      <AdminPageHeader
        description={`카테고리(${categories.length}종), 작업 유형(${workTypes.length}종) 및 분야별 기본 사용 도구를 관리해요. 저장하면 글쓰기 화면에 반영돼요.`}
        currentHref={ROUTES.adminCategories}
      />

      <div className="flex flex-wrap items-center justify-between gap-(--space-xs)">
        <h2 className="text-(length:--fs-h3) leading-7 font-medium">
          카테고리 · 작업 유형 · 도구 관리
        </h2>
        <SettingSaveBar
          unsavedCount={unsavedCount}
          isSaving={isSaving}
          onReset={() => groups.forEach(({ clear }) => clear())}
          onSave={handleSave}
        />
      </div>
      <FieldError id="setting-save-error" message={unsavedCount > 0 ? saveError : ''} />

      <div inert={isSaving} className="flex flex-col gap-5">
        <div className="grid items-start gap-(--space-sm) md:grid-cols-2">
          <NumberedList
            title="카테고리"
            changes={changes.category}
            getNote={({ id }) =>
              `기본 도구 ${changes.tool.items.filter((tool) => tool.categoryIds.includes(id)).length}개`
            }
            onDelete={(item) => handleDelete({ target: 'category', item })}
          />
          <NumberedList
            title="작업 유형"
            changes={changes.workType}
            onDelete={(item) => handleDelete({ target: 'workType', item })}
          />
        </div>
        <ToolManager
          savedTools={tools}
          changes={changes.tool}
          categories={categories}
          onDelete={(item) => handleDelete({ target: 'tool', item })}
        />
      </div>

      {deleteRequest && (
        <DeleteSettingFlow
          request={deleteRequest}
          onDelete={() => changes[deleteRequest.target].remove(deleteRequest.item.id)}
          onHide={changes.tool.change}
          onClose={() => setDeleteRequest(null)}
        />
      )}
      {leave && (
        <ConfirmDialog
          title="저장하지 않은 내용이 사라져요"
          description="지금 나가면 추가·수정·삭제한 내용이 반영되지 않아요."
          confirmLabel="저장 안 하고 나가기"
          onConfirm={() => allowLeave(leave)}
          onClose={() => setLeave(null)}
        />
      )}
    </main>
  );
}

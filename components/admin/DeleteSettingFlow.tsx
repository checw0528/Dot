'use client';

import { useState, useTransition } from 'react';

import { useAdminToast } from './AdminToastProvider';
import { deleteSetting, saveTools } from './category-actions';
import { ConfirmModal } from './ConfirmModal';
import { DeleteBlockedModal } from './DeleteBlockedModal';

import type { NamedItem, Tool } from './types';

export type DeleteRequest =
  { target: 'category' | 'workType'; item: NamedItem } | { target: 'tool'; item: Tool };

type DeleteSettingFlowProps = {
  request: DeleteRequest;
  onClose: () => void;
};

const TITLES = {
  category: '카테고리를 삭제할까요?',
  workType: '작업 유형을 삭제할까요?',
  tool: '도구를 삭제할까요?',
};

// 삭제할지 묻고, 쓰는 게시글이 있어서 지울 수 없으면 안내창으로 바꾼다
export function DeleteSettingFlow({ request, onClose }: DeleteSettingFlowProps) {
  const [isBlocked, setIsBlocked] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');
  const [isPending, startTransition] = useTransition();
  const showToast = useAdminToast();
  const { target, item } = request;

  const handleConfirm = () => {
    setErrorMessage('');
    startTransition(async () => {
      const result = await deleteSetting(target, item.id);
      if (result.ok) {
        onClose();
        showToast(`${item.name} 항목을 삭제했어요.`);
      } else if ('isInUse' in result) {
        setIsBlocked(true);
      } else {
        setErrorMessage(result.message);
      }
    });
  };

  const handleHide = () => {
    if (request.target !== 'tool') return;
    setErrorMessage('');
    startTransition(async () => {
      const result = await saveTools([{ ...request.item, isActive: false }]);
      if (result.ok) {
        onClose();
        showToast(`${item.name} 도구의 노출을 중지했어요.`);
      } else {
        setErrorMessage(result.message);
      }
    });
  };

  if (isBlocked) {
    return (
      <DeleteBlockedModal
        target={target}
        isPending={isPending}
        errorMessage={errorMessage}
        onHide={request.target === 'tool' && request.item.isActive ? handleHide : undefined}
        onClose={onClose}
      />
    );
  }

  return (
    <ConfirmModal
      text={{
        title: TITLES[target],
        body: `"${item.name}" 항목이 글쓰기 화면에서 사라지고 되돌릴 수 없어요. 사용 중인 게시글이 있으면 삭제되지 않아요.`,
        confirmLabel: '삭제',
      }}
      isDanger
      isPending={isPending}
      errorMessage={errorMessage}
      onConfirm={handleConfirm}
      onClose={onClose}
    />
  );
}

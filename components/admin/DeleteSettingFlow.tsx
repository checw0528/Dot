'use client';

import { useState, useTransition } from 'react';

import { checkSettingInUse } from './category-actions';
import { ConfirmModal } from './ConfirmModal';
import { DeleteBlockedModal } from './DeleteBlockedModal';

import type { NamedItem, Tool } from './types';

export type DeleteRequest =
  { target: 'category' | 'workType'; item: NamedItem } | { target: 'tool'; item: Tool };

type DeleteSettingFlowProps = {
  request: DeleteRequest;
  onDelete: () => void; // 저장할 때 지울 목록에 넣는다
  onHide: (tool: Tool) => void;
  onClose: () => void;
};

const TITLES = {
  category: '카테고리를 삭제할까요?',
  workType: '작업 유형을 삭제할까요?',
  tool: '도구를 삭제할까요?',
};

// 삭제할지 묻고, 쓰는 게시글이 있어서 지울 수 없으면 안내창으로 바꾼다
export function DeleteSettingFlow({ request, onDelete, onHide, onClose }: DeleteSettingFlowProps) {
  const [isBlocked, setIsBlocked] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');
  const [isPending, startTransition] = useTransition();
  const { target, item } = request;

  const handleConfirm = () => {
    setErrorMessage('');
    startTransition(async () => {
      const result = await checkSettingInUse(target, item.id);
      if (result.ok) {
        onDelete();
        onClose();
      } else if ('isInUse' in result) {
        setIsBlocked(true);
      } else {
        setErrorMessage(result.message);
      }
    });
  };

  const handleHide = () => {
    if (request.target !== 'tool') return;
    onHide({ ...request.item, isActive: false });
    onClose();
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
        body: `"변경사항 저장"을 누르면 "${item.name}" 항목이 삭제되고 되돌릴 수 없어요. 사용 중인 게시글이 있으면 삭제되지 않아요.`,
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

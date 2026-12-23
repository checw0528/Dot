'use client';

import { useState } from 'react';

import { ConfirmDialog } from '@/components/common/ConfirmDialog';

import { deletePost } from './actions';
import { showPageToast } from './Toast';

type DeletePostDialogProps = {
  postId: number;
  onClose: () => void;
  onDeleted: () => void;
};

export function DeletePostDialog({ postId, onClose, onDeleted }: DeletePostDialogProps) {
  const [isPending, setIsPending] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleConfirm = async () => {
    setIsPending(true);
    try {
      const result = await deletePost(postId);
      if (result.ok) {
        showPageToast('게시글을 삭제했어요.');
        onDeleted();
        return;
      }
      setError(result.message);
    } catch {
      setError('삭제하지 못했어요. 네트워크를 확인하고 다시 시도해 주세요.');
    }
    setIsPending(false);
  };

  return (
    <ConfirmDialog
      title="게시글을 삭제할까요?"
      description={error ?? '이미지·댓글·좋아요도 함께 지워지고 되돌릴 수 없어요.'}
      confirmLabel="삭제하기"
      isPending={isPending}
      onConfirm={handleConfirm}
      onClose={onClose}
    />
  );
}

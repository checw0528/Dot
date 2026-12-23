'use client';

import { useState, useTransition } from 'react';
import { useRouter } from 'next/navigation';

import { ConfirmDialog } from '@/components/common/ConfirmDialog';
import { useToast } from '@/components/common/useToast';

import { deleteComparison } from './actions';
import { getGrowthHref } from './growth-query';

type DeleteComparisonButtonProps = {
  comparisonId: number;
  name: string;
};

export function DeleteComparisonButton({ comparisonId, name }: DeleteComparisonButtonProps) {
  const router = useRouter();
  const [isConfirming, setIsConfirming] = useState(false);
  const [isPending, startTransition] = useTransition();
  const { toast, showToast } = useToast();

  const handleDelete = () => {
    startTransition(async () => {
      try {
        const result = await deleteComparison(comparisonId);
        setIsConfirming(false);
        if (result.ok) {
          router.replace(getGrowthHref({ isManaging: true }), { scroll: false });
        } else {
          showToast(result.message);
        }
      } catch {
        setIsConfirming(false);
        showToast('비교를 삭제하지 못했어요. 네트워크를 확인해 주세요.');
      }
    });
  };

  return (
    <>
      <button
        type="button"
        onClick={() => setIsConfirming(true)}
        className="type-caption h-5.5 shrink-0 cursor-pointer rounded-full border border-(--point-error) bg-(--bg-default) px-2.5 text-(--point-error)"
      >
        삭제하기
      </button>
      {isConfirming && (
        <ConfirmDialog
          title={`${name}을 삭제할까요?`}
          description="삭제한 비교는 되돌릴 수 없어요. 게시글은 지워지지 않아요."
          confirmLabel="삭제하기"
          isPending={isPending}
          onConfirm={handleDelete}
          onClose={() => setIsConfirming(false)}
        />
      )}
      {toast}
    </>
  );
}

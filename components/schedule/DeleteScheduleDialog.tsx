'use client';

import { useTransition } from 'react';

import { runAction } from '@/components/auth/run-action';
import { ConfirmDialog } from '@/components/common/ConfirmDialog';

import type { DeleteSchedule, Schedule } from './types';

type DeleteScheduleDialogProps = {
  schedule: Schedule;
  deleteAction: DeleteSchedule;
  onDeleted: () => void;
  onError: (message: string) => void;
  onClose: () => void;
};

export function DeleteScheduleDialog({
  schedule,
  deleteAction,
  onDeleted,
  onError,
  onClose,
}: DeleteScheduleDialogProps) {
  const [isDeleting, startDeleting] = useTransition();

  const handleDelete = () => {
    startDeleting(async () => {
      const result = await runAction(() => deleteAction(schedule.id));
      onClose();
      if (result.ok) onDeleted();
      else onError(result.message);
    });
  };

  return (
    <ConfirmDialog
      title="일정을 삭제할까요?"
      description={`'${schedule.title}' 일정이 삭제되고 되돌릴 수 없어요.`}
      confirmLabel="삭제하기"
      isPending={isDeleting}
      onConfirm={handleDelete}
      onClose={onClose}
    />
  );
}

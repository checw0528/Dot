'use client';

import { useState } from 'react';
import { ClipboardList, X } from 'lucide-react';

import { FieldError } from '@/components/auth/FieldError';
import { ConfirmDialog } from '@/components/common/ConfirmDialog';
import { Modal } from '@/components/mypage/Modal';
import { useLeaveGuard } from '@/components/post/useLeaveGuard';

import { deleteSchedule, saveSchedule } from './actions';
import { CompletedField } from './CompletedField';
import { DateField } from './DateField';
import { DeleteScheduleDialog } from './DeleteScheduleDialog';
import { MemoField } from './MemoField';
import { ScheduleFormFooter } from './ScheduleFormFooter';
import { TitleField } from './TitleField';
import { TypeField } from './TypeField';
import { useScheduleForm } from './useScheduleForm';

import type { SubmitEvent } from 'react';
import type { DeleteSchedule, SaveSchedule, Schedule } from './types';

type ScheduleModalProps = {
  schedule: Schedule | null; // null이면 새 일정 등록
  today: string;
  saveAction?: SaveSchedule; // 없으면 내 일정으로 저장한다
  deleteAction?: DeleteSchedule;
  onClose: () => void;
  onDone?: (message: string) => void; // 저장이나 삭제가 끝났을 때 보여줄 알림
};

export function ScheduleModal({
  schedule,
  today,
  saveAction = saveSchedule,
  deleteAction = deleteSchedule,
  onClose,
  onDone,
}: ScheduleModalProps) {
  const [isDeleteAsked, setIsDeleteAsked] = useState(false);
  const [deleteError, setDeleteError] = useState('');
  const [leave, setLeave] = useState<(() => void) | null>(null);

  const handleDone = (message: string) => {
    onClose();
    onDone?.(message);
  };

  const form = useScheduleForm(schedule, saveAction, () =>
    handleDone(schedule ? '일정을 저장했어요.' : '일정을 등록했어요.'),
  );
  const allowLeave = useLeaveGuard(form.isDirty, (next) => setLeave(() => next));
  const title = schedule ? '일정 수정' : '일정 등록';

  const handleClose = () => {
    if (form.isDirty) setLeave(() => onClose);
    else onClose();
  };

  const handleSubmit = (event: SubmitEvent<HTMLFormElement>) => {
    setDeleteError('');
    form.handleSubmit(event);
  };

  return (
    <>
      <Modal
        label={title}
        onClose={handleClose}
        isLocked={form.isSaving}
        className="max-w-128 rounded-2xl"
      >
        <form
          method="post"
          noValidate
          onSubmit={handleSubmit}
          onChange={form.handleChange}
          className="flex flex-col gap-(--space-sm) p-(--space-md) text-(length:--fs-body-sub)"
        >
          <header className="flex items-start justify-between border-b border-(--border-default) pb-3">
            <h2 className="flex items-center gap-1 text-(length:--fs-h3) leading-7 font-medium">
              <ClipboardList className="size-5" />
              {title}
            </h2>
            <button
              type="button"
              aria-label="창 닫기"
              disabled={form.isSaving}
              onClick={handleClose}
              className="flex size-8 cursor-pointer items-center justify-center rounded-lg bg-(--bg-strong) text-(--text-inverse)"
            >
              <X className="size-5" />
            </button>
          </header>

          <TitleField
            defaultTitle={schedule?.title ?? ''}
            errorMessage={form.fieldErrors.title?.[0]}
          />

          <DateField
            defaultDate={schedule?.date ?? ''}
            today={today}
            errorMessage={form.fieldErrors.date?.[0]}
            onChange={form.handleDateChange}
          />

          <TypeField defaultType={schedule?.type ?? 'contest'} />

          <MemoField defaultMemo={schedule?.memo ?? ''} />

          <CompletedField defaultChecked={schedule?.isCompleted ?? false} />

          <FieldError
            id="schedule-error"
            message={form.isSaving ? undefined : deleteError || form.saveError}
          />

          <ScheduleFormFooter
            isSaving={form.isSaving}
            onDelete={schedule ? () => setIsDeleteAsked(true) : undefined}
            onClose={handleClose}
          />
        </form>
      </Modal>
      {/* Esc를 누르면 확인 창만 닫히도록 두 확인 창은 일정 창 바깥에 둔다 */}
      {schedule && isDeleteAsked && (
        <DeleteScheduleDialog
          schedule={schedule}
          deleteAction={deleteAction}
          onDeleted={() => handleDone('일정을 삭제했어요.')}
          onError={setDeleteError}
          onClose={() => setIsDeleteAsked(false)}
        />
      )}
      {leave && (
        <ConfirmDialog
          title="저장하지 않은 내용이 사라져요"
          description="지금 닫으면 입력한 일정이 저장되지 않아요."
          confirmLabel="수정 내용 버리기"
          onConfirm={() => {
            allowLeave(leave);
            onClose(); // 나갔다가 돌아왔을 때 버린 내용이 남아 있지 않게 한다
          }}
          onClose={() => setLeave(null)}
        />
      )}
    </>
  );
}

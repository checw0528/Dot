'use client';

import { startTransition, useActionState, useState, useTransition } from 'react';
import { ClipboardList, Trash2, X } from 'lucide-react';
import { z } from 'zod';

import { FieldError } from '@/components/auth/FieldError';
import { Modal } from '@/components/mypage/Modal';

import { deleteSchedule, saveSchedule } from './actions';
import { CompletedField } from './CompletedField';
import { DateField } from './DateField';
import { MemoField } from './MemoField';
import { MAX_TITLE_LENGTH, scheduleSchema } from './schemas';
import { TypeField } from './TypeField';

import type { ChangeEvent, SubmitEvent } from 'react';
import type { ActionResult } from '@/components/auth/types';
import type { DeleteSchedule, SaveSchedule, Schedule, ScheduleFieldErrors } from './types';

const OFFLINE_ERROR = '저장하지 못했어요. 인터넷 연결을 확인해 주세요.';
const OFFLINE_DELETE_ERROR = '삭제하지 못했어요. 인터넷 연결을 확인해 주세요.';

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
  const [fieldErrors, setFieldErrors] = useState<ScheduleFieldErrors>({});
  const [isDeleteAsked, setIsDeleteAsked] = useState(false);
  const [deleteError, setDeleteError] = useState('');
  const [result, submitAction, isSaving] = useActionState(submitSchedule, null);
  const [isDeleting, startDeleting] = useTransition();

  const title = schedule ? '일정 수정' : '일정 등록';
  const isPending = isSaving || isDeleting;
  const saveError = result?.ok === false && !result.fieldErrors ? result.message : '';

  async function submitSchedule(
    _prev: ActionResult | null,
    formData: FormData,
  ): Promise<ActionResult> {
    let nextResult: ActionResult;
    try {
      nextResult = await saveAction(formData);
    } catch (error) {
      // 인터넷이 끊겨도 오류 화면으로 넘어가 입력한 내용을 잃지 않게 한다
      console.error('[ScheduleModal]', error);
      return { ok: false, message: OFFLINE_ERROR };
    }
    if (nextResult.ok) {
      onClose();
      onDone?.(schedule ? '일정을 저장했어요.' : '일정을 등록했어요.');
    } else {
      setFieldErrors(nextResult.fieldErrors ?? {});
    }
    return nextResult;
  }

  const handleSubmit = (event: SubmitEvent<HTMLFormElement>) => {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    if (schedule) formData.set('id', String(schedule.id));
    const parsed = scheduleSchema.safeParse(Object.fromEntries(formData));
    setFieldErrors(parsed.success ? {} : z.flattenError(parsed.error).fieldErrors);
    if (!parsed.success) return;

    setDeleteError('');
    startTransition(() => submitAction(formData));
  };

  const handleChange = (event: ChangeEvent<HTMLFormElement>) => {
    const { name } = event.target;
    setFieldErrors((prev) => ({ ...prev, [name]: undefined }));
  };

  // 실수로 지우지 않게 한 번 더 눌러야 삭제한다
  const handleDelete = () => {
    if (!schedule) return;
    if (!isDeleteAsked) {
      setIsDeleteAsked(true);
      return;
    }
    startDeleting(async () => {
      try {
        const deleteResult = await deleteAction(schedule.id);
        if (deleteResult.ok) {
          onClose();
          onDone?.('일정을 삭제했어요.');
        } else {
          setDeleteError(deleteResult.message);
        }
      } catch (error) {
        console.error('[ScheduleModal]', error);
        setDeleteError(OFFLINE_DELETE_ERROR);
      }
    });
  };

  return (
    <Modal label={title} onClose={onClose} className="max-w-128 rounded-2xl">
      <form
        method="post"
        noValidate
        onSubmit={handleSubmit}
        onChange={handleChange}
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
            onClick={onClose}
            className="flex size-8 cursor-pointer items-center justify-center rounded-lg bg-(--bg-strong) text-(--text-inverse)"
          >
            <X className="size-5" />
          </button>
        </header>

        <label className="flex flex-col gap-1.5">
          <span className="leading-4.5 font-bold">
            제목 <span className="text-(--point-error)">*</span>
          </span>
          <input
            name="title"
            type="text"
            defaultValue={schedule?.title}
            placeholder="예: 14회 UX/UI 공모전"
            maxLength={MAX_TITLE_LENGTH}
            aria-invalid={fieldErrors.title ? true : undefined}
            aria-describedby={fieldErrors.title ? 'title-error' : undefined}
            className="input aria-invalid:bg-(--point-error-bg)!"
          />
          <FieldError id="title-error" message={fieldErrors.title?.[0]} />
        </label>

        <DateField
          defaultDate={schedule?.date ?? ''}
          today={today}
          errorMessage={fieldErrors.date?.[0]}
          onChange={() => setFieldErrors((prev) => ({ ...prev, date: undefined }))}
        />

        <TypeField defaultType={schedule?.type ?? 'contest'} />

        <MemoField defaultMemo={schedule?.memo ?? ''} />

        <CompletedField defaultChecked={schedule?.isCompleted ?? false} />

        <FieldError
          id="schedule-error"
          message={isPending ? undefined : deleteError || saveError}
        />

        <footer className="flex items-center justify-end gap-(--space-xs) border-t border-(--border-default) pt-(--space-xs) font-bold">
          {schedule && (
            <button
              type="button"
              onClick={handleDelete}
              disabled={isPending}
              className="mr-auto flex h-8.5 cursor-pointer items-center gap-1 px-3 text-(--point-error)"
            >
              <Trash2 className="size-4" />
              {isDeleteAsked ? '한 번 더 누르면 삭제돼요' : '일정 삭제'}
            </button>
          )}
          <button
            type="button"
            onClick={onClose}
            className="h-10.5 cursor-pointer rounded-lg border border-(--border-default) px-(--space-sm)"
          >
            취소
          </button>
          <button
            type="submit"
            disabled={isPending}
            className="h-10.5 cursor-pointer rounded-lg bg-(--bg-strong) px-(--space-sm) text-(--text-inverse) disabled:cursor-default disabled:opacity-60"
          >
            {isSaving ? '저장하는 중이에요' : '일정 저장'}
          </button>
        </footer>
      </form>
    </Modal>
  );
}

import { startTransition, useActionState, useState } from 'react';
import { z } from 'zod';

import { runAction } from '@/components/auth/run-action';

import { scheduleSchema } from './schemas';

import type { ChangeEvent, SubmitEvent } from 'react';
import type { ActionResult } from '@/components/auth/types';
import type { SaveSchedule, Schedule, ScheduleFieldErrors } from './types';

export function useScheduleForm(
  schedule: Schedule | null,
  saveAction: SaveSchedule,
  onSaved: () => void,
) {
  const [fieldErrors, setFieldErrors] = useState<ScheduleFieldErrors>({});
  const [isDirty, setIsDirty] = useState(false); // 저장하지 않은 내용이 있는지
  const [result, submitAction, isSaving] = useActionState(submitSchedule, null);

  async function submitSchedule(
    _prev: ActionResult | null,
    formData: FormData,
  ): Promise<ActionResult> {
    const nextResult = await runAction(() => saveAction(formData));
    if (nextResult.ok) onSaved();
    else setFieldErrors(nextResult.fieldErrors ?? {});
    return nextResult;
  }

  const handleSubmit = (event: SubmitEvent<HTMLFormElement>) => {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    if (schedule) formData.set('id', String(schedule.id));
    const parsed = scheduleSchema.safeParse(Object.fromEntries(formData));
    setFieldErrors(parsed.success ? {} : z.flattenError(parsed.error).fieldErrors);
    if (parsed.success) startTransition(() => submitAction(formData));
  };

  // 고치기 시작한 칸의 오류만 지운다
  const handleEdit = (name: string) => {
    setIsDirty(true);
    setFieldErrors((prev) => ({ ...prev, [name]: undefined }));
  };

  return {
    fieldErrors,
    isDirty,
    isSaving,
    saveError: result?.ok === false && !result.fieldErrors ? result.message : '',
    handleSubmit,
    handleChange: (event: ChangeEvent<HTMLFormElement>) => handleEdit(event.target.name),
    handleDateChange: () => handleEdit('date'), // 날짜는 달력에서 골라서 form의 onChange가 불리지 않는다
  };
}

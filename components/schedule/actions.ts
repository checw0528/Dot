'use server';

import { revalidatePath } from 'next/cache';
import { z } from 'zod';

import { getCurrentUser } from '@/components/auth/get-current-user';
import { createClient } from '@/lib/supabase/server';

import { scheduleIdSchema, scheduleSchema } from './schemas';

import type { ActionResult } from '@/components/auth/types';

const LOGIN_REQUIRED = '로그인이 필요해요. 다시 로그인해 주세요.';
const INVALID_INPUT = '입력값을 확인해 주세요.';

// id가 있으면 수정, 없으면 새로 등록한다
export async function saveSchedule(
  _prev: ActionResult | null,
  formData: FormData,
): Promise<ActionResult> {
  const supabase = await createClient();
  const user = await getCurrentUser(supabase);
  if (!user) return { ok: false, message: LOGIN_REQUIRED };

  const id = scheduleIdSchema.optional().safeParse(formData.get('id') ?? undefined);
  const parsed = scheduleSchema.safeParse(Object.fromEntries(formData));
  if (!id.success) return { ok: false, message: INVALID_INPUT };
  if (!parsed.success) {
    return {
      ok: false,
      message: INVALID_INPUT,
      fieldErrors: z.flattenError(parsed.error).fieldErrors,
    };
  }

  const values = {
    title: parsed.data.title,
    schedule_date: parsed.data.date,
    type: parsed.data.type,
    memo: parsed.data.memo || null,
    is_completed: parsed.data.isCompleted, // completed_at은 DB 트리거가 채운다
  };
  const table = supabase.from('schedules');
  const query =
    id.data === undefined
      ? table.insert({ ...values, user_id: user.id })
      : table.update(values).eq('id', id.data).eq('user_id', user.id);

  const { data, error } = await query.select('id');
  if (error || data.length === 0) {
    console.error('[saveSchedule]', error ?? '저장된 일정이 없음');
    return { ok: false, message: '일정을 저장하지 못했어요. 잠시 후 다시 시도해 주세요.' };
  }

  revalidatePath('/mypage', 'layout');
  return { ok: true };
}

export async function deleteSchedule(scheduleId: number): Promise<ActionResult> {
  const supabase = await createClient();
  const user = await getCurrentUser(supabase);
  if (!user) return { ok: false, message: LOGIN_REQUIRED };

  const id = scheduleIdSchema.safeParse(scheduleId);
  if (!id.success) return { ok: false, message: INVALID_INPUT };

  const { data, error } = await supabase
    .from('schedules')
    .delete()
    .eq('id', id.data)
    .eq('user_id', user.id)
    .select('id');
  // 권한이 없으면 오류 없이 0개만 지워지므로 지워진 개수도 확인한다
  if (error || data.length === 0) {
    console.error('[deleteSchedule]', error ?? '삭제된 일정이 없음');
    return { ok: false, message: '일정을 삭제하지 못했어요. 잠시 후 다시 시도해 주세요.' };
  }

  revalidatePath('/mypage', 'layout');
  return { ok: true };
}

import 'server-only';

import { z } from 'zod';

import { scheduleIdSchema, scheduleSchema } from './schemas';

import type { SupabaseClient } from '@supabase/supabase-js';
import type { ActionResult } from '@/components/auth/types';
import type { Database } from '@/types/database.types';

const INVALID_INPUT = '입력값을 확인해 주세요.';
const SAVE_FAILED = '일정을 저장하지 못했어요. 잠시 후 다시 시도해 주세요.';
const DELETE_FAILED = '일정을 삭제하지 못했어요. 잠시 후 다시 시도해 주세요.';
const NOT_FOUND = '이 일정을 찾지 못했어요. 이미 삭제됐을 수 있으니 새로고침해서 확인해 주세요.';

// 본인 화면과 관리자 화면이 같이 쓴다. 권한은 부르는 Server Action에서 먼저 확인한다.
// id가 있으면 수정, 없으면 새로 등록한다
export async function writeSchedule(
  supabase: SupabaseClient<Database>,
  userId: string,
  formData: FormData,
): Promise<ActionResult> {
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
      ? table.insert({ ...values, user_id: userId })
      : table.update(values).eq('id', id.data).eq('user_id', userId);

  const { data, error } = await query.select('id');
  if (error || data.length === 0) {
    console.error('[writeSchedule]', error ?? '저장된 일정이 없음');
    return { ok: false, message: error ? SAVE_FAILED : NOT_FOUND };
  }
  return { ok: true };
}

export async function removeSchedule(
  supabase: SupabaseClient<Database>,
  userId: string,
  scheduleId: number,
): Promise<ActionResult> {
  const id = scheduleIdSchema.safeParse(scheduleId);
  if (!id.success) return { ok: false, message: INVALID_INPUT };

  const { data, error } = await supabase
    .from('schedules')
    .delete()
    .eq('id', id.data)
    .eq('user_id', userId)
    .select('id');
  // 권한이 없으면 오류 없이 0개만 지워지므로 지워진 개수도 확인한다
  if (error || data.length === 0) {
    console.error('[removeSchedule]', error ?? '삭제된 일정이 없음');
    return { ok: false, message: error ? DELETE_FAILED : NOT_FOUND };
  }
  return { ok: true };
}

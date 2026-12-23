'use server';

import { revalidatePath } from 'next/cache';

import { getTodayInKorea } from '@/components/schedule/calendar';
import { getCurrentUser } from '@/lib/auth';
import { ROUTES } from '@/lib/routes';
import { createClient } from '@/lib/supabase/server';

import { getPeriodErrors, MAX_COMPARISON_COUNT } from './comparison-rules';
import { comparisonIdSchema, comparisonSchema } from './schemas';

import type { ComparisonInput } from './types';

type SaveResult = { ok: true; comparisonId: number } | { ok: false; message: string };
type DeleteResult = { ok: true } | { ok: false; message: string };

const LOGIN_REQUIRED = '로그인이 필요해요. 다시 로그인해 주세요.';
const INVALID_INPUT = '입력값을 확인해 주세요.';
const SAVE_FAILED = '비교를 저장하지 못했어요. 잠시 후 다시 시도해 주세요.';
const DELETE_FAILED = '비교를 삭제하지 못했어요. 잠시 후 다시 시도해 주세요.';

// comparisonId가 있으면 수정, 없으면 새로 등록한다.
export async function saveComparison(
  input: ComparisonInput,
  comparisonId?: number,
): Promise<SaveResult> {
  const user = await getCurrentUser();
  if (!user) return { ok: false, message: LOGIN_REQUIRED };

  const id = comparisonIdSchema.optional().safeParse(comparisonId);
  const parsed = comparisonSchema.safeParse(input);
  if (!id.success) return { ok: false, message: INVALID_INPUT };
  if (!parsed.success) {
    return { ok: false, message: parsed.error.issues[0]?.message ?? INVALID_INPUT };
  }

  const { before, after, summary } = parsed.data;
  const [periodError] = getPeriodErrors(before, after, getTodayInKorea());
  if (periodError) return { ok: false, message: periodError.message };

  const supabase = await createClient();
  if (id.data === undefined) {
    const { count, error } = await supabase
      .from('comparisons')
      .select('id', { count: 'exact', head: true })
      .eq('user_id', user.id);
    if (error) {
      console.error('[saveComparison]', error);
      return { ok: false, message: SAVE_FAILED };
    }
    if ((count ?? 0) >= MAX_COMPARISON_COUNT) {
      return { ok: false, message: `비교는 최대 ${MAX_COMPARISON_COUNT}개까지 등록할 수 있어요.` };
    }
  }

  const values = {
    before_start_date: before.startDate,
    before_end_date: before.endDate,
    after_start_date: after.startDate,
    after_end_date: after.endDate,
    summary: summary || null,
  };
  const table = supabase.from('comparisons');
  const query =
    id.data === undefined
      ? table.insert({ ...values, user_id: user.id })
      : table.update(values).eq('id', id.data).eq('user_id', user.id);

  const { data, error } = await query.select('id');
  // 권한이 없으면 오류 없이 0개만 바뀌므로 바뀐 개수도 확인한다.
  if (error || data.length === 0) {
    console.error('[saveComparison]', error ?? '저장된 비교가 없음');
    return { ok: false, message: SAVE_FAILED };
  }

  revalidatePath(ROUTES.growth);
  return { ok: true, comparisonId: data[0].id };
}

export async function deleteComparison(comparisonId: number): Promise<DeleteResult> {
  const user = await getCurrentUser();
  if (!user) return { ok: false, message: LOGIN_REQUIRED };

  const id = comparisonIdSchema.safeParse(comparisonId);
  if (!id.success) return { ok: false, message: INVALID_INPUT };

  const supabase = await createClient();
  const { data, error } = await supabase
    .from('comparisons')
    .delete()
    .eq('id', id.data)
    .eq('user_id', user.id)
    .select('id');
  if (error || data.length === 0) {
    console.error('[deleteComparison]', error ?? '삭제된 비교가 없음');
    return { ok: false, message: DELETE_FAILED };
  }

  revalidatePath(ROUTES.growth);
  return { ok: true };
}

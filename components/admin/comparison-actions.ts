'use server';

import { revalidatePath } from 'next/cache';

import { getPeriodErrors, MAX_COMPARISON_COUNT } from '@/components/growth/comparison-rules';
import { comparisonIdSchema, comparisonSchema } from '@/components/growth/schemas';
import { getTodayInKorea } from '@/components/schedule/calendar';

import { requireAdmin } from './require-admin';
import { userIdSchema } from './schemas';

import type { ActionResult } from '@/components/auth/types';
import type { ComparisonInput } from '@/components/growth/types';

type SaveResult = { ok: true; comparisonId: number } | { ok: false; message: string };

const ADMIN_ONLY = '관리자만 할 수 있어요.';
const INVALID_INPUT = '입력값을 확인해 주세요.';
const SAVE_FAILED = '비교를 저장하지 못했어요. 잠시 후 다시 시도해 주세요.';
const DELETE_FAILED = '비교를 삭제하지 못했어요. 잠시 후 다시 시도해 주세요.';
const NOT_FOUND = '이 비교를 찾지 못했어요. 이미 삭제됐을 수 있으니 새로고침해서 확인해 주세요.';

// comparisonId가 있으면 수정, 없으면 새로 등록한다. 검사 규칙은 회원의 성장 기록 화면과 같은 것을 쓴다
export async function saveUserComparison(
  userId: string,
  input: ComparisonInput,
  comparisonId?: number,
): Promise<SaveResult> {
  const admin = await requireAdmin();
  if (!admin) return { ok: false, message: ADMIN_ONLY };

  const ownerId = userIdSchema.safeParse(userId);
  const id = comparisonIdSchema.optional().safeParse(comparisonId);
  const parsed = comparisonSchema.safeParse(input);
  if (!ownerId.success || !id.success) return { ok: false, message: INVALID_INPUT };
  if (!parsed.success) {
    return { ok: false, message: parsed.error.issues[0]?.message ?? INVALID_INPUT };
  }

  const { before, after, summary } = parsed.data;
  const [periodError] = getPeriodErrors(before, after, getTodayInKorea());
  if (periodError) return { ok: false, message: periodError.message };

  if (id.data === undefined) {
    const { count, error } = await admin.supabase
      .from('comparisons')
      .select('id', { count: 'exact', head: true })
      .eq('user_id', ownerId.data);
    if (error) {
      console.error('[saveUserComparison]', error);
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
  const table = admin.supabase.from('comparisons');
  const query =
    id.data === undefined
      ? table.insert({ ...values, user_id: ownerId.data })
      : table.update(values).eq('id', id.data).eq('user_id', ownerId.data);

  const { data, error } = await query.select('id');
  // 권한이 없으면 오류 없이 0개만 바뀌므로 바뀐 개수도 확인한다
  if (error || data.length === 0) {
    console.error('[saveUserComparison]', error ?? '저장된 비교가 없음');
    return { ok: false, message: error ? SAVE_FAILED : NOT_FOUND };
  }

  revalidatePath('/admin', 'layout');
  return { ok: true, comparisonId: data[0].id };
}

export async function deleteUserComparison(
  userId: string,
  comparisonId: number,
): Promise<ActionResult> {
  const admin = await requireAdmin();
  if (!admin) return { ok: false, message: ADMIN_ONLY };

  const ownerId = userIdSchema.safeParse(userId);
  const id = comparisonIdSchema.safeParse(comparisonId);
  if (!ownerId.success || !id.success) return { ok: false, message: INVALID_INPUT };

  const { data, error } = await admin.supabase
    .from('comparisons')
    .delete()
    .eq('id', id.data)
    .eq('user_id', ownerId.data)
    .select('id');
  if (error || data.length === 0) {
    console.error('[deleteUserComparison]', error ?? '삭제된 비교가 없음');
    return { ok: false, message: error ? DELETE_FAILED : NOT_FOUND };
  }

  revalidatePath('/admin', 'layout');
  return { ok: true };
}

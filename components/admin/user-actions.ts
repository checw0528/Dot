'use server';

import { revalidatePath } from 'next/cache';
import { z } from 'zod';

import { writeProfile } from '@/components/mypage/profile-mutations';

import { requireAdmin } from './require-admin';
import { roleSchema, suspensionSchema, userIdSchema } from './schemas';

import type { ActionResult } from '@/components/auth/types';
import type { UserRole } from './types';

const ADMIN_ONLY: ActionResult = { ok: false, message: '관리자만 할 수 있어요.' };
const INVALID_INPUT = '입력값을 확인해 주세요.';

export async function suspendUser(
  _prev: ActionResult | null,
  formData: FormData,
): Promise<ActionResult> {
  const admin = await requireAdmin();
  if (!admin) return ADMIN_ONLY;

  const parsed = suspensionSchema.safeParse(Object.fromEntries(formData));
  if (!parsed.success) {
    return {
      ok: false,
      message: INVALID_INPUT,
      fieldErrors: z.flattenError(parsed.error).fieldErrors,
    };
  }

  const { error } = await admin.supabase.rpc('set_user_suspension', {
    p_user_id: parsed.data.userId,
    p_duration: parsed.data.duration,
    p_reason: parsed.data.reason,
  });
  if (error) {
    console.error('[suspendUser]', error);
    return {
      ok: false,
      message: '정지하지 못했어요. 본인, 탈퇴한 회원, 마지막 관리자는 정지할 수 없어요.',
    };
  }

  revalidatePath('/admin', 'layout');
  return { ok: true };
}

export async function releaseUser(userId: string): Promise<ActionResult> {
  const admin = await requireAdmin();
  if (!admin) return ADMIN_ONLY;

  const id = userIdSchema.safeParse(userId);
  if (!id.success) return { ok: false, message: INVALID_INPUT };

  // 기간을 보내지 않으면 정지가 풀린다
  const { error } = await admin.supabase.rpc('set_user_suspension', { p_user_id: id.data });
  if (error) {
    console.error('[releaseUser]', error);
    return { ok: false, message: '정지를 해제하지 못했어요. 잠시 후 다시 시도해 주세요.' };
  }

  revalidatePath('/admin', 'layout');
  return { ok: true };
}

export async function changeUserRole(userId: string, role: UserRole): Promise<ActionResult> {
  const admin = await requireAdmin();
  if (!admin) return ADMIN_ONLY;

  const parsed = z.object({ id: userIdSchema, role: roleSchema }).safeParse({ id: userId, role });
  if (!parsed.success) return { ok: false, message: INVALID_INPUT };

  const { data, error } = await admin.supabase
    .from('profiles')
    .update({ role: parsed.data.role })
    .eq('id', parsed.data.id)
    .select('id');
  if (error || data.length === 0) {
    console.error('[changeUserRole]', error ?? '수정된 회원이 없음');
    return {
      ok: false,
      message: '권한을 바꾸지 못했어요. 본인과 마지막 관리자의 권한은 바꿀 수 없어요.',
    };
  }

  revalidatePath('/admin', 'layout');
  return { ok: true };
}

export async function saveUserProfile(userId: string, formData: FormData): Promise<ActionResult> {
  const admin = await requireAdmin();
  if (!admin) return ADMIN_ONLY;

  const id = userIdSchema.safeParse(userId);
  if (!id.success) return { ok: false, message: INVALID_INPUT };

  const result = await writeProfile(admin.supabase, id.data, formData);
  if (result.ok) revalidatePath('/', 'layout'); // 닉네임과 사진은 피드·블로그에도 나온다
  return result;
}

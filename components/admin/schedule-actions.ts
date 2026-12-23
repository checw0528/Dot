'use server';

import { revalidatePath } from 'next/cache';

import { removeSchedule, writeSchedule } from '@/components/schedule/mutations';

import { requireAdmin } from './require-admin';
import { userIdSchema } from './schemas';

import type { ActionResult } from '@/components/auth/types';

const ADMIN_ONLY: ActionResult = { ok: false, message: '관리자만 할 수 있어요.' };
const INVALID_INPUT: ActionResult = { ok: false, message: '입력값을 확인해 주세요.' };

export async function saveUserSchedule(userId: string, formData: FormData): Promise<ActionResult> {
  const admin = await requireAdmin();
  if (!admin) return ADMIN_ONLY;

  const id = userIdSchema.safeParse(userId);
  if (!id.success) return INVALID_INPUT;

  const result = await writeSchedule(admin.supabase, id.data, formData);
  if (result.ok) revalidatePath('/admin', 'layout');
  return result;
}

export async function deleteUserSchedule(
  userId: string,
  scheduleId: number,
): Promise<ActionResult> {
  const admin = await requireAdmin();
  if (!admin) return ADMIN_ONLY;

  const id = userIdSchema.safeParse(userId);
  if (!id.success) return INVALID_INPUT;

  const result = await removeSchedule(admin.supabase, id.data, scheduleId);
  if (result.ok) revalidatePath('/admin', 'layout');
  return result;
}

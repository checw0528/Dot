'use server';

import { revalidatePath } from 'next/cache';

import { getCurrentUser } from '@/components/auth/get-current-user';
import { createClient } from '@/lib/supabase/server';

import { removeSchedule, writeSchedule } from './mutations';

import type { ActionResult } from '@/components/auth/types';

const LOGIN_REQUIRED = '로그인이 필요해요. 다시 로그인해 주세요.';

export async function saveSchedule(formData: FormData): Promise<ActionResult> {
  const supabase = await createClient();
  const user = await getCurrentUser(supabase);
  if (!user) return { ok: false, message: LOGIN_REQUIRED };

  const result = await writeSchedule(supabase, user.id, formData);
  if (result.ok) revalidatePath('/mypage', 'layout');
  return result;
}

export async function deleteSchedule(scheduleId: number): Promise<ActionResult> {
  const supabase = await createClient();
  const user = await getCurrentUser(supabase);
  if (!user) return { ok: false, message: LOGIN_REQUIRED };

  const result = await removeSchedule(supabase, user.id, scheduleId);
  if (result.ok) revalidatePath('/mypage', 'layout');
  return result;
}

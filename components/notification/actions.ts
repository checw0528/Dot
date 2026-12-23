'use server';

import { revalidatePath } from 'next/cache';

import { createClient } from '@/lib/supabase/server';

import { getNotificationSummary } from './queries';
import { markReadSchema } from './schemas';
import type { NotificationActionResult, NotificationSummary } from './types';

export async function refreshNotifications(): Promise<
  ({ ok: true } & NotificationSummary) | { ok: false; message: string }
> {
  const supabase = await createClient();
  const {
    data: { user },
    error: userError,
  } = await supabase.auth.getUser();

  if (userError || !user) {
    return { ok: false, message: '로그인이 필요합니다.' };
  }

  const summary = await getNotificationSummary(supabase, user.id);
  if (summary.hasError) {
    return { ok: false, message: '알림을 불러오지 못했어요. 잠시 후 다시 시도해 주세요.' };
  }

  return { ok: true, ...summary };
}

export async function markNotificationRead(
  notificationId: number,
): Promise<NotificationActionResult> {
  const supabase = await createClient();
  const {
    data: { user },
    error: userError,
  } = await supabase.auth.getUser();

  if (userError || !user) {
    return { ok: false, message: '로그인이 필요합니다.' };
  }

  const parsed = markReadSchema.safeParse({ notificationId });
  if (!parsed.success) {
    return { ok: false, message: '올바른 알림 정보가 아닙니다.' };
  }

  // notifications 테이블 UPDATE 권한은 is_read 컬럼에만 부여되어 있고 read_at은 DB 트리거가 자동 기록합니다.
  const { error } = await supabase
    .from('notifications')
    .update({ is_read: true })
    .eq('id', parsed.data.notificationId)
    .eq('recipient_id', user.id)
    .eq('is_read', false);

  if (error) {
    console.error('[markNotificationRead]', error);
    return { ok: false, message: '알림을 읽음 처리하지 못했어요.' };
  }

  revalidatePath('/', 'layout');
  return { ok: true };
}

export async function markAllNotificationsRead(): Promise<NotificationActionResult> {
  const supabase = await createClient();
  const {
    data: { user },
    error: userError,
  } = await supabase.auth.getUser();

  if (userError || !user) {
    return { ok: false, message: '로그인이 필요합니다.' };
  }

  const { error } = await supabase.rpc('mark_all_notifications_read');

  if (error) {
    console.error('[markAllNotificationsRead]', error);
    return { ok: false, message: '알림을 모두 읽음 처리하지 못했어요.' };
  }

  revalidatePath('/', 'layout');
  return { ok: true, unreadCount: 0 };
}

import 'server-only';

import { ROUTES } from '@/lib/routes';
import type { createClient } from '@/lib/supabase/server';

import type { NotificationItem, NotificationSummary, NotificationType } from './types';

type SupabaseServerClient = Awaited<ReturnType<typeof createClient>>;

const NOTIFICATION_LIMIT = 30;
const VALID_TYPES = new Set<NotificationType>([
  'comment',
  'reply',
  'like',
  'schedule_d3',
  'schedule_d1',
]);

function normalizeType(raw: string): NotificationType {
  if (VALID_TYPES.has(raw as NotificationType)) {
    return raw as NotificationType;
  }
  return 'comment';
}

function resolveHref(type: NotificationType, postId: number | null): string | null {
  if (type === 'schedule_d3' || type === 'schedule_d1') {
    return ROUTES.schedule;
  }
  if (postId !== null) {
    return ROUTES.post(postId);
  }
  return null;
}

export async function getNotificationSummary(
  supabase: SupabaseServerClient,
  userId: string,
): Promise<NotificationSummary> {
  const [listRes, countRes] = await Promise.all([
    supabase
      .from('notifications')
      .select(
        'id, type, message, is_read, created_at, post_id, schedule_id, actor:profiles!notifications_actor_id_fkey(nickname), post:posts!notifications_post_id_fkey(title), schedule:schedules!notifications_schedule_id_fkey(title)',
      )
      .eq('recipient_id', userId)
      .order('created_at', { ascending: false })
      .order('id', { ascending: false })
      .limit(NOTIFICATION_LIMIT),
    supabase
      .from('notifications')
      .select('id', { count: 'exact', head: true })
      .eq('recipient_id', userId)
      .eq('is_read', false),
  ]);

  if (listRes.error) {
    console.error('[getNotificationSummary] list failed', listRes.error);
  }
  if (countRes.error) {
    console.error('[getNotificationSummary] count failed', countRes.error);
  }

  const items: NotificationItem[] = (listRes.data ?? []).map((row) => {
    const type = normalizeType(row.type);
    const isSchedule = type === 'schedule_d3' || type === 'schedule_d1';
    const contextTitle = isSchedule ? (row.schedule?.title ?? null) : (row.post?.title ?? null);

    return {
      id: row.id,
      type,
      message: row.message,
      isRead: row.is_read,
      createdAt: row.created_at,
      actorNickname: row.actor?.nickname ?? null,
      contextTitle,
      href: resolveHref(type, row.post_id),
    };
  });

  const fallbackUnread = items.filter((item) => !item.isRead).length;
  const hasError = Boolean(listRes.error || countRes.error);

  return {
    items,
    unreadCount: countRes.error ? fallbackUnread : (countRes.count ?? 0),
    hasError,
  };
}

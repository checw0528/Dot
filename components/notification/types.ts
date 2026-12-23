export type NotificationType = 'comment' | 'reply' | 'like' | 'schedule_d3' | 'schedule_d1';

export type NotificationItem = {
  id: number;
  type: NotificationType;
  message: string;
  isRead: boolean;
  createdAt: string;
  actorNickname: string | null;
  contextTitle: string | null;
  href: string | null;
};

export type NotificationSummary = {
  items: NotificationItem[];
  unreadCount: number;
  hasError: boolean;
};

export type NotificationActionResult =
  | { ok: true; unreadCount?: number }
  | { ok: false; message: string };

import type { NotificationItem } from '@/components/notification/types';

export type Viewer =
  | { role: 'guest' }
  | {
      role: 'user' | 'admin';
      nickname: string;
      avatarUrl: string | null;
      hasNewNotification: boolean;
      unreadNotificationCount: number;
      notifications: NotificationItem[];
    };

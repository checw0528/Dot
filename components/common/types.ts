export type Viewer =
  | { role: 'guest' }
  | {
      role: 'user' | 'admin';
      nickname: string;
      avatarUrl: string | null;
      hasNewNotification: boolean;
    };

export type Viewer =
  { role: 'guest' } | { role: 'user' | 'admin'; nickname: string; hasNewNotification: boolean };

export type Viewer =
  | { role: 'guest' }
  | { role: 'user' | 'admin'; name: string; nickname: string; hasNewNotification: boolean };

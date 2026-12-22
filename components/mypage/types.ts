import type { PasswordChangeInput } from './schemas';

export type Profile = {
  name: string;
  nickname: string;
  email: string;
  bio: string;
  school: string;
  major: string;
  grade: string;
  field: string;
  job: string;
};

export type LikedPost = { id: string; authorNickname: string };

export type MyComment = { id: string; content: string; postTitle: string; createdAt: string };

export type ProfileTab = 'basic' | 'decorate' | 'account';

export type UploadStatus =
  | { state: 'idle' }
  | { state: 'uploading'; fileName: string; percent: number; description: string }
  | { state: 'error'; fileName: string; message: string };

export type PasswordFieldErrors = Partial<Record<keyof PasswordChangeInput, string[]>>;

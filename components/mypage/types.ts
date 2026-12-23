import type { BannerIconId, PasswordChangeInput, ProfileInput } from './schemas';

export type Profile = {
  nickname: string;
  email: string;
  bio: string;
  school: string;
  major: string;
  gradeStatus: string;
  field: string;
  job: string;
  avatarUrl: string | null;
  bannerUrl: string | null;
  bannerIcon: BannerIconId;
};

export type LikedPost = { id: string; authorNickname: string };

export type MyComment = { id: string; content: string; postTitle: string; createdAt: string };

export type ProfileTab = 'basic' | 'decorate' | 'account';

export type ProfileFieldErrors = Partial<Record<keyof ProfileInput, string[]>>;

export type PasswordFieldErrors = Partial<Record<keyof PasswordChangeInput, string[]>>;

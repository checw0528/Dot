import type { BannerIconId, PasswordChangeInput, ProfileInput } from './schemas';

// 프로필 설정에서 고치는 정보. 본인 화면과 관리자 화면이 같이 쓴다
export type ProfileInfo = {
  id: string;
  nickname: string;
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

export type Profile = ProfileInfo & { email: string };

// 목록의 한 페이지. page는 실제로 보여주는 페이지 번호다
export type PagedItems<T> = { items: T[]; page: number; pageCount: number };

export type MyPost = {
  id: string;
  title: string;
  workTypeName: string;
  imageId: string | null;
  isPrivate: boolean;
  publishedAt: string;
};

export type LikedPost = {
  id: number;
  title: string;
  authorNickname: string | null; // 탈퇴한 사용자면 null
  imageId: string | null;
  likeCount: number;
};

export type MyComment = {
  id: string;
  content: string;
  postId: number | null; // 볼 수 없는 글이면 null
  postTitle: string;
  createdAt: string;
};

export type ProfileTab = 'basic' | 'decorate' | 'account';

export type ProfileFieldErrors = Partial<Record<keyof ProfileInput, string[]>>;

export type PasswordFieldErrors = Partial<Record<keyof PasswordChangeInput, string[]>>;

import type { SuspensionDuration } from './suspension';

export type UserRole = 'user' | 'admin';
export type UserStatus = 'active' | 'suspended' | 'withdrawn';

export type AdminUser = {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  status: UserStatus;
  suspendedDuration: SuspensionDuration | null;
  isMe: boolean;
  joinedAt: string;
};

export type FoundUser = AdminUser & { postCount: number };

export type PostStatus = '공개' | '비공개' | '임시저장';

export type AdminPost = {
  id: number;
  title: string;
  authorName: string;
  category: string;
  status: PostStatus;
  createdAt: string;
};

export type AdminComment = {
  id: number;
  content: string;
  kind: '댓글' | '답글';
  isEdited: boolean;
  authorName: string;
  postTitle: string;
  createdAt: string;
};

export type AdminStats = {
  totalUsers: number;
  suspendedUsers: number;
  totalPosts: number;
  totalComments: number;
};

export type PagedList<Item> = { items: Item[]; totalCount: number };

export type SearchType = 'all' | 'users' | 'posts' | 'comments';

export type SearchResult = {
  counts: Record<SearchType, number>;
  users: FoundUser[];
  posts: AdminPost[];
  comments: AdminComment[];
};

export type NamedItem = { id: number; name: string };

// 카테고리와 작업 유형. 아직 저장하지 않은 새 항목은 id가 음수다
export type Setting = NamedItem & { slug: string; sortOrder: number };

export type Tool = NamedItem & {
  categoryIds: number[];
  isActive: boolean;
  sortOrder: number;
};

export type SettingTarget = 'category' | 'workType';

export type DeleteTarget = SettingTarget | 'tool';

// 회원의 발행된 게시글. date는 한국 날짜 (YYYY-MM-DD)
export type GrowthPost = {
  id: number;
  title: string;
  date: string;
  workType: string;
  category: string;
  isPublic: boolean;
};

export type GrowthSnapshotData = {
  label: string;
  badge: string;
  monthlyCounts: { month: string; count: number }[];
  shares: { label: string; percent: number }[];
};

export type GrowthComparison = {
  id: number;
  name: string;
  period: string;
  before: GrowthSnapshotData;
  after: GrowthSnapshotData;
  summary: string;
};

export type UserGrowthData = { posts: GrowthPost[]; comparisons: GrowthComparison[] };

import type { ComparisonInput, GrowthPost } from '@/components/growth/types';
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
  postId: number | null; // 검색 결과에는 글 번호가 없어서 null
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
  input: ComparisonInput; // 수정할 때 채워 넣는 저장된 값
};

export type UserGrowthData = { posts: GrowthPost[]; comparisons: GrowthComparison[] };

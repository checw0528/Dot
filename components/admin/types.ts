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

export type Tool = NamedItem & {
  categoryIds: number[];
  isActive: boolean;
  sortOrder: number;
};

export type DeleteTarget = 'category' | 'workType' | 'tool';

export type GrowthSnapshotData = {
  label: string;
  badge: string;
  monthlyCounts: { month: string; count: number }[];
  shares: { label: string; percent: number }[];
  shareCaption: string;
};

export type Milestone = {
  id: string;
  date: string;
  tag: string;
  title: string;
  description: string;
  tooltip: string;
};

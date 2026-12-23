export type AdminUser = {
  id: string;
  name: string;
  email: string;
  role: '관리자' | '회원';
  status: '정상' | '정지' | '탈퇴';
  suspensionPeriod?: string;
  isMe?: boolean;
  joinedAt: string;
};

export type PostStatus = '공개' | '비공개' | '임시저장';

export type AdminPost = {
  id: string;
  title: string;
  authorName: string;
  category: string;
  status: PostStatus;
  createdAt: string;
};

export type AdminComment = {
  id: string;
  content: string;
  kind: '댓글' | '답글';
  authorName: string;
  postTitle: string;
  createdAt: string;
};

export type FoundUser = {
  id: string;
  name: string;
  email: string;
  joinedAt: string;
  postCount: number;
};

export type SearchResult = {
  users: FoundUser[];
  posts: AdminPost[];
  comments: AdminComment[];
};

export type SearchType = 'all' | 'users' | 'posts' | 'comments';

export type Tool = { id: string; name: string; fields: string[] };

export type DeleteTarget = 'category' | 'postType' | 'tool';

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

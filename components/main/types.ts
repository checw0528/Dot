// 카테고리는 DB에서 관리하므로 slug도 정해 두지 않는다. 'all'은 전체 목록이다.
export type CategorySlug = string;

export type CategoryPreview = {
  title: string;
  imageId: string | null;
};

export type Category = {
  slug: CategorySlug;
  name: string;
  postCount: number | null; // 세지 못했으면 null
  preview: CategoryPreview | null;
};

export type Deadline = {
  title: string;
  daysLeft: number;
};

export type PostSort = 'popular' | 'latest' | 'views' | 'oldest';

export type CategoryPost = {
  id: number;
  title: string;
  categorySlug: CategorySlug;
  imageId: string | null;
  isLiked: boolean;
  likeCount: number;
  viewCount: number;
  authorName: string;
  workType: string;
  toolNames: string[];
};

export type SearchTool = {
  id: number;
  name: string;
};

// 목록 주소의 쿼리(?q=, ?tool=, ?sort=, ?page=, ?panel=)에 담기는 값
export type CategoryQuery = {
  keyword: string;
  toolIds: number[];
  sort: PostSort;
  page: number;
  isSearchOpen: boolean;
};

export type CategorySlug =
  'all' | 'web-design' | 'it' | 'architecture' | 'visual-editing' | 'motion-graphics';

export type Category = {
  slug: CategorySlug;
  name: string;
  postCount: number;
};

export type Deadline = {
  title: string;
  daysLeft: number;
};

export type PostSort = 'popular' | 'latest' | 'views' | 'oldest';

export type CategoryPost = {
  id: string;
  title: string;
  categorySlug: CategorySlug;
  isLiked: boolean;
};

export type SearchResult = {
  id: string;
  title: string;
  authorName: string;
  workType: string;
  toolNames: string[];
};

export type SearchCategoryFilter = {
  slug: CategorySlug;
  label: string;
};

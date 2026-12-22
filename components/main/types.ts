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

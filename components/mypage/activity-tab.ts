export type ActivityTab = 'posts' | 'likes' | 'comments';

export const ACTIVITY_TABS: { key: ActivityTab; label: string }[] = [
  { key: 'posts', label: '내 게시글' },
  { key: 'likes', label: '좋아요한 게시물' },
  { key: 'comments', label: '내가 쓴 댓글' },
];

export function toActivityTab(value: string | string[] | undefined): ActivityTab {
  return value === 'likes' || value === 'comments' ? value : 'posts';
}

import { ROUTES } from '@/lib/routes';

import { AdminPageHeader } from './AdminPageHeader';
import { AdminSummary } from './AdminSummary';
import { CommentSection } from './CommentSection';
import { PostSection } from './PostSection';
import { getAdminComments, getAdminPosts, getAdminStats, getAdminUsers } from './queries';
import { ScrollToHash } from './ScrollToHash';
import { UserSection } from './UserSection';

export type DashboardPages = { users: number; posts: number; comments: number };

type AdminDashboardProps = {
  pages: DashboardPages;
  selectedCommentId: number | null;
  today: string;
};

export async function AdminDashboard({ pages, selectedCommentId, today }: AdminDashboardProps) {
  const [stats, users, posts, comments] = await Promise.all([
    getAdminStats(),
    getAdminUsers(pages.users),
    getAdminPosts(pages.posts),
    getAdminComments(pages.comments),
  ]);

  // 한 표의 페이지를 넘겨도 다른 표의 페이지는 그대로 둔다
  const getHref = (section: keyof DashboardPages) => (page: number) => {
    const next = { ...pages, [section]: page };
    const query = new URLSearchParams({
      users: String(next.users),
      posts: String(next.posts),
      comments: String(next.comments),
    });
    return `${ROUTES.admin}?${query}`;
  };

  return (
    <main className="mx-auto flex w-full max-w-298.5 flex-col gap-8 px-(--page-padding-x) py-8">
      <div className="flex flex-col gap-(--space-sm)">
        <AdminPageHeader />
        <AdminSummary stats={stats} />
      </div>
      <UserSection
        users={users}
        suspendedCount={stats?.suspendedUsers}
        page={pages.users}
        today={today}
        getHref={getHref('users')}
      />
      <PostSection posts={posts} page={pages.posts} getHref={getHref('posts')} />
      <CommentSection
        comments={comments}
        selectedId={selectedCommentId}
        page={pages.comments}
        getHref={getHref('comments')}
      />
      <ScrollToHash selectedId={selectedCommentId} />
    </main>
  );
}

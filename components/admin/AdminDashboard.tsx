import { AdminPageHeader } from './AdminPageHeader';
import { AdminSummary } from './AdminSummary';
import { CommentSection } from './CommentSection';
import { MOCK_COMMENTS, MOCK_POSTS, MOCK_USERS } from './mock-data';
import { PostSection } from './PostSection';
import { UserSection } from './UserSection';

export function AdminDashboard() {
  return (
    <main className="mx-auto flex w-full max-w-298.5 flex-col gap-8 px-(--page-padding-x) py-8">
      <div className="flex flex-col gap-(--space-sm)">
        <AdminPageHeader />
        <AdminSummary />
      </div>
      <UserSection users={MOCK_USERS} />
      <PostSection posts={MOCK_POSTS} />
      <CommentSection comments={MOCK_COMMENTS} />
    </main>
  );
}

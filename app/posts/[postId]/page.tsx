import { PostDetail } from '@/components/post/PostDetail';

export default function PostDetailPage() {
  return (
    <main className="flex flex-col gap-(--space-xl)">
      <PostDetail variant="author" />
      <PostDetail variant="viewer" />
      <PostDetail variant="withdrawn" />
    </main>
  );
}

import { AdminGate } from '@/components/admin/AdminGate';
import { AdminListPage } from '@/components/admin/AdminListPage';
import { PostSection } from '@/components/admin/PostSection';
import { getAdminPosts } from '@/components/admin/queries';
import { toPage } from '@/components/admin/search-params';
import { ROUTES } from '@/lib/routes';

import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: '게시글 관리',
  description: '비공개와 임시저장을 포함한 모든 게시글을 관리해요.',
};

type AdminPostsPageProps = {
  searchParams: Promise<{ page?: string }>;
};

export default function AdminPostsPage({ searchParams }: AdminPostsPageProps) {
  return (
    <AdminGate>
      <AdminListPage currentHref={ROUTES.adminPosts}>
        <PostsWithPage searchParams={searchParams} />
      </AdminListPage>
    </AdminGate>
  );
}

async function PostsWithPage({ searchParams }: AdminPostsPageProps) {
  const page = toPage((await searchParams).page);
  const posts = await getAdminPosts(page);

  return (
    <PostSection
      posts={posts}
      page={page}
      getHref={(nextPage) => `${ROUTES.adminPosts}?page=${nextPage}`}
    />
  );
}

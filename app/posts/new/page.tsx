import { Suspense } from 'react';
import type { Metadata } from 'next';
import { redirect } from 'next/navigation';

import { PageLoading } from '@/components/common/PageLoading';
import { PostEditorPage } from '@/components/post/PostEditorPage';
import {
  getEditablePost,
  getMyDrafts,
  getPostFormOptions,
  parsePostId,
} from '@/components/post/queries';
import { getCurrentUser } from '@/lib/auth';
import { ROUTES } from '@/lib/routes';

export const metadata: Metadata = {
  title: '포트폴리오 작성 | Dot',
  description: '나의 작업물을 포트폴리오로 기록해 보세요.',
};

export default function NewPostPage({ searchParams }: PageProps<'/posts/new'>) {
  return (
    <Suspense fallback={<PageLoading />}>
      <NewPost searchParams={searchParams} />
    </Suspense>
  );
}

async function NewPost({ searchParams }: Pick<PageProps<'/posts/new'>, 'searchParams'>) {
  const user = await getCurrentUser();
  if (!user) redirect(`${ROUTES.login}?next=${encodeURIComponent(ROUTES.postNew)}`);

  const { draft } = await searchParams;
  const draftId = parsePostId(typeof draft === 'string' ? draft : undefined);
  const [post, options, drafts] = await Promise.all([
    draftId ? getEditablePost(draftId) : null,
    getPostFormOptions(),
    getMyDrafts(user.id),
  ]);
  // 게시한 글은 수정 화면에서 고칩니다.
  if (post?.isPublished) redirect(ROUTES.postEdit(post.id));

  return <PostEditorPage post={post} options={options} drafts={drafts} />;
}

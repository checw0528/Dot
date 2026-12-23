import { Suspense } from 'react';
import type { Metadata } from 'next';
import { notFound, redirect } from 'next/navigation';

import { Forbidden } from '@/components/common/Forbidden';
import { PageLoading } from '@/components/common/PageLoading';
import { PostEditorPage } from '@/components/post/PostEditorPage';
import { getEditablePost, getPostFormOptions, parsePostId } from '@/components/post/queries';
import { ROUTES } from '@/lib/routes';

export const metadata: Metadata = { title: '포트폴리오 수정 | Dot' };

export default function EditPostPage({ params }: PageProps<'/posts/[postId]/edit'>) {
  return (
    <Suspense fallback={<PageLoading />}>
      <EditPost params={params} />
    </Suspense>
  );
}

async function EditPost({ params }: Pick<PageProps<'/posts/[postId]/edit'>, 'params'>) {
  const postId = parsePostId((await params).postId);
  if (!postId) notFound();
  const [post, options] = await Promise.all([getEditablePost(postId), getPostFormOptions()]);
  if (!post) return <Forbidden />;
  if (!post.isPublished) redirect(ROUTES.postDraft(post.id));

  return <PostEditorPage post={post} options={options} drafts={[]} />;
}

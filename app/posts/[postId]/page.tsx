import { Suspense } from 'react';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';

import { Forbidden } from '@/components/common/Forbidden';
import { PageLoading } from '@/components/common/PageLoading';
import { PostDetail } from '@/components/post/PostDetail';
import { getPostDetail, getRecentPosts, parsePostId } from '@/components/post/queries';
import { ROUTES } from '@/lib/routes';

type PostPageProps = PageProps<'/posts/[postId]'>;

// 비공개·임시저장 글은 본인이 보더라도 제목과 이미지를 메타데이터에 넣지 않습니다.
export async function generateMetadata({ params }: PostPageProps): Promise<Metadata> {
  const postId = parsePostId((await params).postId);
  const post = postId ? await getPostDetail(postId) : null;
  if (!post?.isPublic) return { title: '게시글 | Dot', robots: { index: false } };

  const title = post.title ?? '게시글';
  const description = post.content_text?.replace(/\s+/g, ' ').slice(0, 150) || undefined;
  const imageId = post.thumbnail_image_id ?? post.imageIds[0];
  return {
    title: `${title} | Dot`,
    description,
    openGraph: {
      type: 'article',
      title,
      description,
      images: imageId ? [ROUTES.image(imageId)] : undefined,
    },
  };
}

export default function PostDetailPage({ params }: PostPageProps) {
  return (
    <Suspense fallback={<PageLoading />}>
      <PostView params={params} />
    </Suspense>
  );
}

async function PostView({ params }: Pick<PostPageProps, 'params'>) {
  const postId = parsePostId((await params).postId);
  if (!postId) notFound();
  const post = await getPostDetail(postId);
  if (!post) return <Forbidden />;
  const recentPosts = post.author?.deleted_at ? [] : await getRecentPosts(post.author_id);

  return <PostDetail post={post} recentPosts={recentPosts} />;
}

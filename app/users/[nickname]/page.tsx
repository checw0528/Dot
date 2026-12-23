import { Suspense } from 'react';
import type { Metadata } from 'next';
import { notFound, redirect } from 'next/navigation';

import { BlogEditPage } from '@/components/blog/BlogEditPage';
import { BlogHome } from '@/components/blog/BlogHome';
import { BlogShell } from '@/components/blog/BlogShell';
import { getBlogOwner, getBlogProfile, getCarouselWorks } from '@/components/blog/queries';
import { PageLoading } from '@/components/common/PageLoading';
import { ROUTES } from '@/lib/routes';

type BlogPageProps = PageProps<'/users/[nickname]'>;

export async function generateMetadata({ params }: BlogPageProps): Promise<Metadata> {
  const owner = await getBlogOwner((await params).nickname);
  if (!owner) return { title: '존재하지 않는 페이지 | Dot' };
  return {
    title: `${owner.nickname}의 블로그 | Dot`,
    description: `${owner.nickname}의 소개와 대표 작업물을 볼 수 있어요.`,
  };
}

export default function BlogPage(props: BlogPageProps) {
  return (
    <Suspense fallback={<PageLoading />}>
      <BlogView {...props} />
    </Suspense>
  );
}

async function BlogView({ params, searchParams }: BlogPageProps) {
  const [{ nickname }, { mode, view }] = await Promise.all([params, searchParams]);
  const owner = await getBlogOwner(nickname);
  if (!owner) notFound();

  if (mode === 'edit') {
    if (!owner.canManage) redirect(ROUTES.blog(owner.nickname));
    const { profile, isReadable } = await getBlogProfile(owner.id);
    return (
      <BlogShell>
        <BlogEditPage
          ownerId={owner.id}
          nickname={owner.nickname}
          profile={profile}
          isReadable={isReadable}
        />
      </BlogShell>
    );
  }

  const [{ profile }, works] = await Promise.all([
    getBlogProfile(owner.id),
    getCarouselWorks(owner.id),
  ]);
  return (
    <BlogShell>
      <BlogHome
        owner={owner}
        profile={profile}
        works={works}
        isVisitorView={owner.isMine && view === 'visitor'}
      />
    </BlogShell>
  );
}

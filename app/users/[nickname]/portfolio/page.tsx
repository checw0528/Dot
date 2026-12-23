import { Suspense } from 'react';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';

import { BlogShell } from '@/components/blog/BlogShell';
import { PortfolioGallery } from '@/components/blog/PortfolioGallery';
import {
  getBlogOwner,
  getPinnedWorks,
  getWorks,
  getWorkTypesWithCount,
  WORKS_PER_PAGE,
} from '@/components/blog/queries';
import { PageLoading } from '@/components/common/PageLoading';

type PortfolioPageProps = PageProps<'/users/[nickname]/portfolio'>;

export async function generateMetadata({ params }: PortfolioPageProps): Promise<Metadata> {
  const owner = await getBlogOwner((await params).nickname);
  if (!owner) return { title: '존재하지 않는 페이지 | Dot' };
  return {
    title: `${owner.nickname}의 포트폴리오 | Dot`,
    description: `${owner.nickname}의 작업물을 작업 유형별로 볼 수 있어요.`,
  };
}

export default function PortfolioPage(props: PortfolioPageProps) {
  return (
    <Suspense fallback={<PageLoading />}>
      <PortfolioView {...props} />
    </Suspense>
  );
}

async function PortfolioView({ params, searchParams }: PortfolioPageProps) {
  const [{ nickname }, query] = await Promise.all([params, searchParams]);
  const owner = await getBlogOwner(nickname);
  if (!owner) notFound();

  const isVisitorView = owner.isMine && query.view === 'visitor';
  const hasPrivate = owner.canManage && !isVisitorView;
  const workTypes = await getWorkTypesWithCount(owner.id, hasPrivate);
  const selectedType = workTypes.find((workType) => workType.slug === query.type) ?? null;
  const pageCount = Math.max(1, Math.ceil((selectedType?.count ?? 0) / WORKS_PER_PAGE));
  const page = Math.min(pageCount, Math.max(1, Math.trunc(Number(query.page)) || 1));
  const works = selectedType
    ? await getWorks({ ownerId: owner.id, workTypeId: selectedType.id, hasPrivate, page })
    : await getPinnedWorks(owner.id);

  return (
    <BlogShell>
      <PortfolioGallery
        owner={owner}
        workTypes={workTypes}
        selectedType={selectedType}
        works={works}
        page={page}
        pageCount={pageCount}
        isVisitorView={isVisitorView}
      />
    </BlogShell>
  );
}

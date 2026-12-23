import Link from 'next/link';
import { Eye, SquarePen } from 'lucide-react';

import { ROUTES } from '@/lib/routes';

import { BlogNav } from './BlogNav';
import { VisitorBanner } from './VisitorBanner';
import { WorkCard } from './WorkCard';

import type { BlogOwner, Work, WorkTypeWithCount } from './queries';

const PINS_PER_TYPE = 3;

type PortfolioGalleryProps = {
  owner: BlogOwner;
  workTypes: WorkTypeWithCount[];
  selectedType: WorkTypeWithCount | null;
  works: Work[];
  page: number;
  pageCount: number;
  isVisitorView: boolean;
};

export function PortfolioGallery({
  owner,
  workTypes,
  selectedType,
  works,
  page,
  pageCount,
  isVisitorView,
}: PortfolioGalleryProps) {
  const canManage = owner.canManage && !isVisitorView;
  const getHref = (query: { type?: string; page?: number; isVisitor?: boolean }) => {
    const params = new URLSearchParams();
    if (query.type) params.set('type', query.type);
    if (query.page && query.page > 1) params.set('page', String(query.page));
    if (query.isVisitor ?? isVisitorView) params.set('view', 'visitor');
    const search = params.toString();
    return `${ROUTES.portfolio(owner.nickname)}${search ? `?${search}` : ''}`;
  };
  const total = selectedType?.count ?? workTypes.reduce((sum, workType) => sum + workType.count, 0);

  return (
    <>
      {isVisitorView && (
        <VisitorBanner href={getHref({ type: selectedType?.slug, isVisitor: false })} />
      )}
      <div className="dtb-wrap dtb-wide">
        <BlogNav
          backHref={`${ROUTES.blog(owner.nickname)}${isVisitorView ? '?view=visitor' : ''}`}
          backLabel="블로그 홈"
          sections={[]}
        />
        <div className="dtb-title">
          <h1>{selectedType?.name ?? '포트폴리오 갤러리'}</h1>
          {canManage && owner.isMine && (
            <div className="dtb-right">
              <Link
                className="dtb-purple"
                href={getHref({ type: selectedType?.slug, isVisitor: true })}
                style={{ display: 'flex', alignItems: 'center', gap: 6 }}
              >
                <Eye /> 방문자 시점으로 보기
              </Link>
              <Link
                className="dtb-navy"
                href={ROUTES.postNew}
                style={{ display: 'flex', alignItems: 'center', gap: 6 }}
              >
                <SquarePen /> 포트폴리오 작성
              </Link>
            </div>
          )}
        </div>
        <p className="dtb-count">
          {owner.nickname} · 총 {total}개 작품
        </p>
        <nav className="dtb-tabs" aria-label="작업 유형">
          <Link href={getHref({})} aria-current={selectedType ? undefined : 'page'}>
            전체
          </Link>
          {workTypes.map((workType) => (
            <Link
              key={workType.id}
              href={getHref({ type: workType.slug })}
              aria-current={selectedType?.id === workType.id ? 'page' : undefined}
            >
              {workType.name} {workType.count}
            </Link>
          ))}
        </nav>

        {selectedType ? (
          <>
            {works.length === 0 && <p className="dtb-empty">아직 등록된 작업물이 없어요</p>}
            <div className="dtb-grid">
              {works.map((work) => (
                <WorkCard key={work.id} work={work} canManage={canManage} hasPin />
              ))}
            </div>
            {pageCount > 1 && (
              <nav className="dtb-pages" aria-label="페이지">
                {page > 1 && (
                  <Link href={getHref({ type: selectedType.slug, page: page - 1 })}>
                    ‹ Previous
                  </Link>
                )}
                {Array.from({ length: pageCount }, (_, index) => index + 1).map((number) => (
                  <Link
                    key={number}
                    href={getHref({ type: selectedType.slug, page: number })}
                    aria-current={number === page ? 'page' : undefined}
                  >
                    {number}
                  </Link>
                ))}
                {page < pageCount && (
                  <Link href={getHref({ type: selectedType.slug, page: page + 1 })}>Next ›</Link>
                )}
              </nav>
            )}
          </>
        ) : (
          workTypes.map((workType) => {
            const pinned = works
              .filter((work) => work.workTypeId === workType.id)
              .slice(0, PINS_PER_TYPE);
            return (
              <section key={workType.id}>
                <div className="dtb-head">
                  <h2>{workType.name}</h2>
                  <Link href={getHref({ type: workType.slug })}>전체 보러가기 →</Link>
                </div>
                <div className="dtb-grid">
                  {pinned.map((work) => (
                    <WorkCard key={work.id} work={work} canManage={canManage} hasPin={false} />
                  ))}
                  {canManage && pinned.length < PINS_PER_TYPE && (
                    <p className="dtb-slot">유형별 목록에서 별을 눌러 고정해 보세요</p>
                  )}
                </div>
              </section>
            );
          })
        )}
      </div>
    </>
  );
}

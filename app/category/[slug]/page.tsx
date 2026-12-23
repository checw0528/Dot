import { Suspense } from 'react';
import { notFound, redirect } from 'next/navigation';

import { getViewer } from '@/components/common/queries';
import { getCategoryHref, parseCategoryQuery } from '@/components/main/category-query';
import { CategoryPostsModal } from '@/components/main/CategoryPostsModal';
import { MainFeedSection } from '@/components/main/MainFeedSection';
import { getCategories, getCategoryPosts, getSearchTools } from '@/components/main/queries';

type CategoryPageProps = {
  params: Promise<{ slug: string }>;
  searchParams: Promise<Record<string, string | string[] | undefined>>;
};

export default function CategoryPage({ params, searchParams }: CategoryPageProps) {
  return (
    <>
      <Suspense>
        <MainFeedSection />
      </Suspense>
      <Suspense>
        <CategoryContent params={params} searchParams={searchParams} />
      </Suspense>
    </>
  );
}

async function CategoryContent({ params, searchParams }: CategoryPageProps) {
  const [{ slug }, searchValues, categories] = await Promise.all([
    params,
    searchParams,
    getCategories(),
  ]);
  const category = categories.find((item) => item.slug === slug);
  if (!category) notFound();

  const query = parseCategoryQuery(searchValues);
  const [{ posts, totalCount, totalPages }, tools, viewer] = await Promise.all([
    getCategoryPosts(slug, query),
    getSearchTools(slug),
    getViewer(),
  ]);
  // 없는 페이지 번호로 들어오면 첫 페이지로 보낸다.
  if (posts.length === 0 && query.page > 1) redirect(getCategoryHref(slug, { ...query, page: 1 }));

  return (
    <CategoryPostsModal
      category={category}
      categories={categories}
      query={query}
      posts={posts}
      totalCount={totalCount}
      totalPages={totalPages}
      tools={tools}
      viewer={viewer}
    />
  );
}

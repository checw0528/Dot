import type { Metadata } from 'next';
import { notFound, redirect } from 'next/navigation';

import { getViewer } from '@/components/common/queries';
import { getCategoryHref, parseCategoryQuery } from '@/components/main/category-query';
import { CategoryPostsModal } from '@/components/main/CategoryPostsModal';
import { getCategories, getCategoryPosts, getSearchTools } from '@/components/main/queries';

type CategoryPageProps = {
  params: Promise<{ slug: string }>;
  searchParams: Promise<Record<string, string | string[] | undefined>>;
};

export async function generateMetadata({ params }: CategoryPageProps): Promise<Metadata> {
  const [{ slug }, categories] = await Promise.all([params, getCategories()]);
  const category = categories.find((item) => item.slug === slug);
  if (!category) return { title: '존재하지 않는 페이지' };

  const name = slug === 'all' ? '전체' : category.name;
  return {
    title: `${name} 포트폴리오`,
    description: `${name} 분야의 공개 포트폴리오를 모아 볼 수 있어요.`,
  };
}

export default async function CategoryPage({ params, searchParams }: CategoryPageProps) {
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

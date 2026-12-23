import 'server-only';

import { cache } from 'react';

import { getDaysLeft, getTodayInKorea } from '@/components/schedule/calendar';
import { createClient } from '@/lib/supabase/server';

import type {
  Category,
  CategoryPost,
  CategoryPreview,
  CategoryQuery,
  CategorySlug,
  Deadline,
  SearchTool,
} from './types';

// 며칠 남은 일정부터 마감 임박으로 볼지 정한다. 숫자를 키우면 더 일찍 보인다.
const DEADLINE_WITHIN_DAYS = 7;
const POSTS_PER_PAGE = 8;
// 대표 작업물은 최근 30일 안에 게시한 글 중에서 고른다.
const POPULAR_WITHIN_DAYS = 30;

// 아직 완료하지 않은 내 일정 중 가장 가까운 하나. 없거나 조회에 실패하면 null이고 배너만 숨긴다.
export async function getNearestDeadline(userId: string): Promise<Deadline | null> {
  const supabase = await createClient();
  const today = getTodayInKorea();

  const { data, error } = await supabase
    .from('schedules')
    .select('title, schedule_date')
    .eq('user_id', userId)
    .eq('is_completed', false)
    .gte('schedule_date', today)
    .order('schedule_date')
    .order('id')
    .limit(1)
    .maybeSingle();
  if (error) {
    console.error('[getNearestDeadline]', error);
    return null;
  }
  if (!data) return null;

  const daysLeft = getDaysLeft(data.schedule_date, today);
  return daysLeft <= DEADLINE_WITHIN_DAYS ? { title: data.title, daysLeft } : null;
}

async function getPostCount(slug?: CategorySlug) {
  const supabase = await createClient();
  const { data, error } = await supabase
    .rpc('search_public_posts', { p_category_slug: slug, p_page: 1, p_page_size: 1 })
    .select('total_count');
  if (error) {
    console.error('[getPostCount]', error);
    return null;
  }
  return data[0]?.total_count ?? 0;
}

// 맨 앞에 전체(all)를 붙인 카테고리 목록. 한 요청 안에서는 여러 번 불러도 한 번만 조회한다.
export const getCategories = cache(async (): Promise<Category[]> => {
  const supabase = await createClient();
  const [categories, popularCards] = await Promise.all([
    supabase.from('categories').select('slug, name').order('sort_order').order('id'),
    supabase.rpc('get_category_popular_cards', { p_days: POPULAR_WITHIN_DAYS }),
  ]);
  if (categories.error) {
    throw new Error('카테고리를 불러오지 못했습니다.', { cause: categories.error });
  }
  // 대표 작업물은 없어도 화면을 볼 수 있으므로 기록만 남긴다.
  if (popularCards.error) console.error('[getCategories]', popularCards.error);

  const previews = new Map<CategorySlug, CategoryPreview>();
  const cards = (popularCards.data ?? [])
    .filter((card) => card.post_id)
    .sort((a, b) => b.popularity_score - a.popularity_score);
  cards.forEach((card) => {
    const preview = { title: card.post_title, imageId: card.resolved_thumbnail_image_id };
    if (!previews.has('all')) previews.set('all', preview);
    if (!previews.has(card.category_slug)) previews.set(card.category_slug, preview);
  });

  return Promise.all(
    [{ slug: 'all', name: 'ALL' }, ...categories.data].map(async ({ slug, name }) => ({
      slug,
      name,
      postCount: await getPostCount(slug === 'all' ? undefined : slug),
      preview: previews.get(slug) ?? null,
    })),
  );
});

async function getToolNames(postIds: number[]) {
  const toolNames = new Map<number, string[]>();
  if (postIds.length === 0) return toolNames;

  const supabase = await createClient();
  const { data, error } = await supabase
    .from('post_tools')
    .select('post_id, custom_name, tools(name)')
    .in('post_id', postIds)
    .order('id');
  if (error) console.error('[getToolNames]', error);

  data?.forEach((row) => {
    const name = row.tools?.name ?? row.custom_name;
    if (name) toolNames.set(row.post_id, [...(toolNames.get(row.post_id) ?? []), name]);
  });
  return toolNames;
}

export async function getCategoryPosts(
  slug: CategorySlug,
  { keyword, toolIds, sort, page }: CategoryQuery,
): Promise<{ posts: CategoryPost[]; totalCount: number; totalPages: number }> {
  const supabase = await createClient();
  const { data, error } = await supabase
    .rpc('search_public_posts', {
      p_category_slug: slug === 'all' ? undefined : slug,
      p_query: keyword || undefined,
      p_tool_ids: toolIds.length > 0 ? toolIds : undefined,
      p_sort: sort,
      p_page: page,
      p_page_size: POSTS_PER_PAGE,
    })
    .select(
      `id, title, category_slug, resolved_thumbnail_image_id, is_liked, like_count, view_count,
       author_nickname, work_type_name, total_count`,
    );
  if (error) throw new Error('게시글 목록을 불러오지 못했습니다.', { cause: error });

  const toolNames = await getToolNames(data.map((post) => post.id));
  const totalCount = data[0]?.total_count ?? 0;

  return {
    posts: data.map((post) => ({
      id: post.id,
      title: post.title,
      categorySlug: post.category_slug,
      imageId: post.resolved_thumbnail_image_id,
      isLiked: post.is_liked,
      likeCount: post.like_count,
      viewCount: post.view_count,
      authorName: post.author_nickname,
      workType: post.work_type_name,
      toolNames: toolNames.get(post.id) ?? [],
    })),
    totalCount,
    totalPages: Math.max(1, Math.ceil(totalCount / POSTS_PER_PAGE)),
  };
}

// 검색창에서 고를 수 있는 도구. 전체(all)는 모든 분야의 도구를 보여준다.
export async function getSearchTools(slug: CategorySlug): Promise<SearchTool[]> {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from('tools')
    .select('id, name, category_tools(categories(slug))')
    .eq('is_active', true)
    .order('sort_order')
    .order('id');
  if (error) {
    console.error('[getSearchTools]', error);
    return [];
  }

  return data
    .filter(
      (tool) =>
        slug === 'all' || tool.category_tools.some((item) => item.categories?.slug === slug),
    )
    .map(({ id, name }) => ({ id, name }));
}

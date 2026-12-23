import { ROUTES } from '@/lib/routes';

import type { CategoryQuery, CategorySlug, PostSort } from './types';

export const SORT_LABELS: Record<PostSort, string> = {
  popular: '인기순',
  latest: '최신순',
  views: '조회순',
  oldest: '오래된순',
};

export const SORT_OPTIONS: PostSort[] = ['popular', 'latest', 'views', 'oldest'];

const KEYWORD_MAX_LENGTH = 100;

type SearchParams = Record<string, string | string[] | undefined>;

const getFirst = (value: string | string[] | undefined) =>
  (Array.isArray(value) ? value[0] : value) ?? '';

const isPositiveInteger = (value: number) => Number.isSafeInteger(value) && value > 0;

// 주소에 이상한 값이 들어 있으면 기본값으로 바꾼다.
export function parseCategoryQuery(params: SearchParams): CategoryQuery {
  const page = Number(getFirst(params.page));
  const toolIds = getFirst(params.tool).split(',').map(Number).filter(isPositiveInteger);

  return {
    keyword: getFirst(params.q).trim().slice(0, KEYWORD_MAX_LENGTH),
    toolIds: [...new Set(toolIds)],
    sort: SORT_OPTIONS.find((option) => option === getFirst(params.sort)) ?? 'popular',
    page: isPositiveInteger(page) ? page : 1,
    isSearchOpen: getFirst(params.panel) === 'search',
  };
}

// 기본값은 주소에서 뺀다.
export function getCategoryHref(slug: CategorySlug, query: Partial<CategoryQuery> = {}) {
  const params = new URLSearchParams();
  if (query.keyword) params.set('q', query.keyword);
  if (query.toolIds?.length) params.set('tool', query.toolIds.join(','));
  if (query.sort && query.sort !== 'popular') params.set('sort', query.sort);
  if (query.page && query.page > 1) params.set('page', String(query.page));
  if (query.isSearchOpen) params.set('panel', 'search');

  const queryString = params.toString();
  return `${ROUTES.category(encodeURIComponent(slug))}${queryString ? `?${queryString}` : ''}`;
}

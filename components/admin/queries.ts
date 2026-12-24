import 'server-only';

import { connection } from 'next/server';

import { getProfileById } from '@/components/mypage/queries';
import { getSchedulesByUser } from '@/components/schedule/queries';

import { toGrowthComparison } from './growth';
import { toAdminPost, toAuthorName, toUserRole } from './mappers';
import { formatKoreanDate } from './format';
import { requireAdmin } from './require-admin';
import { searchResponseSchema } from './schemas';
import { isAccountSuspended, toSuspensionDuration } from './suspension';

import type {
  AdminComment,
  AdminPost,
  AdminStats,
  AdminUser,
  PagedList,
  SearchResult,
  SearchType,
  UserGrowthData,
  UserStatus,
} from './types';

export const ADMIN_PAGE_SIZE = 10;
export const SEARCH_PAGE_SIZE = 20;
const TIMELINE_TEXT_LENGTH = 40; // 타임라인 설명에 보여줄 본문 길이

const getRange = (page: number) =>
  [(page - 1) * ADMIN_PAGE_SIZE, page * ADMIN_PAGE_SIZE - 1] as const;

const isPastLastPage = (error: { code: string }, page: number) =>
  error.code === 'PGRST103' && page > 1;

// 마지막 페이지의 항목을 모두 지웠을 때처럼 없는 페이지를 열면 개수를 한 번 세어 마지막 페이지로 바로 간다.
// 결과는 항상 page보다 작아서 조회가 끝없이 반복되지 않는다
async function getLastPage(
  countQuery: PromiseLike<{ count: number | null; error: unknown }>,
  page: number,
) {
  const { count, error } = await countQuery;
  if (error) console.error('[getLastPage]', error);
  const lastPage = Math.max(1, Math.ceil((count ?? 0) / ADMIN_PAGE_SIZE));
  return Math.min(lastPage, page - 1);
}

// 아래 조회는 실패하면 null을 주고, 화면은 그 자리에만 안내를 보여준다
export async function getAdminStats(): Promise<AdminStats | null> {
  await connection();
  const admin = await requireAdmin();
  if (!admin) return null;

  const { data, error } = await admin.supabase.rpc('get_admin_dashboard_stats');
  const stats = data?.[0];
  if (error || !stats) {
    console.error('[getAdminStats]', error);
    return null;
  }
  return {
    totalUsers: stats.total_users,
    suspendedUsers: stats.suspended_users,
    totalPosts: stats.total_posts,
    totalComments: stats.total_comments,
  };
}

export async function getAdminUsers(page: number): Promise<PagedList<AdminUser> | null> {
  await connection();
  const admin = await requireAdmin();
  if (!admin) return null;

  const { data, error, count } = await admin.supabase
    .from('profiles')
    .select(
      'id, nickname, role, created_at, deleted_at, account_private!account_private_user_id_fkey(email, suspended_duration, suspended_until, is_permanently_suspended)',
      { count: 'exact' },
    )
    .order('created_at', { ascending: false })
    .order('id')
    .range(...getRange(page));
  if (error) {
    if (isPastLastPage(error, page)) {
      const countQuery = admin.supabase
        .from('profiles')
        .select('id', { count: 'exact', head: true });
      return getAdminUsers(await getLastPage(countQuery, page));
    }
    console.error('[getAdminUsers]', error);
    return null;
  }

  const items = data.map((profile) => {
    const account = profile.account_private;
    const isSuspended = isAccountSuspended(account);
    let status: UserStatus = isSuspended ? 'suspended' : 'active';
    if (profile.deleted_at) status = 'withdrawn';

    return {
      id: profile.id,
      name: toAuthorName(profile.nickname),
      email: account?.email ?? (status === 'withdrawn' ? '개인정보 삭제됨' : '-'),
      role: toUserRole(profile.role),
      status,
      suspendedDuration: isSuspended
        ? toSuspensionDuration(account?.suspended_duration ?? null)
        : null,
      isMe: profile.id === admin.user.id,
      joinedAt: formatKoreanDate(profile.created_at),
    };
  });
  return { items, totalCount: count ?? items.length };
}

export async function getAdminPosts(page: number): Promise<PagedList<AdminPost> | null> {
  await connection();
  const admin = await requireAdmin();
  if (!admin) return null;

  const { data, error, count } = await admin.supabase
    .from('posts')
    .select(
      'id, title, status, visibility, created_at, profiles!posts_author_id_fkey(nickname, account_private!account_private_user_id_fkey(suspended_until, is_permanently_suspended)), categories(name), work_types(name)',
      { count: 'exact' },
    )
    .order('created_at', { ascending: false })
    .order('id')
    .range(...getRange(page));
  if (error) {
    if (isPastLastPage(error, page)) {
      const countQuery = admin.supabase.from('posts').select('id', { count: 'exact', head: true });
      return getAdminPosts(await getLastPage(countQuery, page));
    }
    console.error('[getAdminPosts]', error);
    return null;
  }

  const items = data.map((post) =>
    toAdminPost(
      post,
      [post.categories?.name, post.work_types?.name],
      toAuthorName(post.profiles?.nickname, isAccountSuspended(post.profiles?.account_private)),
    ),
  );
  return { items, totalCount: count ?? items.length };
}

export async function getAdminComments(page: number): Promise<PagedList<AdminComment> | null> {
  await connection();
  const admin = await requireAdmin();
  if (!admin) return null;

  const { data, error, count } = await admin.supabase
    .from('comments')
    .select(
      'id, content, parent_id, is_edited, created_at, profiles!comments_author_id_fkey(nickname), posts!comments_post_id_fkey(id, title)',
      { count: 'exact' },
    )
    .eq('is_deleted', false)
    .order('created_at', { ascending: false })
    .order('id')
    .range(...getRange(page));
  if (error) {
    if (isPastLastPage(error, page)) {
      const countQuery = admin.supabase
        .from('comments')
        .select('id', { count: 'exact', head: true })
        .eq('is_deleted', false);
      return getAdminComments(await getLastPage(countQuery, page));
    }
    console.error('[getAdminComments]', error);
    return null;
  }

  const items = data.map((comment) => ({
    id: comment.id,
    content: comment.content,
    kind: comment.parent_id === null ? ('댓글' as const) : ('답글' as const),
    isEdited: comment.is_edited,
    authorName: toAuthorName(comment.profiles?.nickname),
    postId: comment.posts?.id ?? null,
    postTitle: comment.posts?.title || '제목 없음',
    createdAt: formatKoreanDate(comment.created_at),
  }));
  return { items, totalCount: count ?? items.length };
}

// 댓글 관리 목록에서 이 댓글이 있는 페이지. 앞에 있는 댓글을 세므로 getAdminComments와 정렬이 같아야 한다
export async function getCommentPage(commentId: number) {
  await connection();
  const admin = await requireAdmin();
  if (!admin) return 1;

  const comment = await admin.supabase
    .from('comments')
    .select('created_at')
    .eq('id', commentId)
    .eq('is_deleted', false)
    .maybeSingle();
  if (comment.error) console.error('[getCommentPage]', comment.error);
  if (!comment.data) return 1;

  const { created_at: createdAt } = comment.data;
  const { count, error } = await admin.supabase
    .from('comments')
    .select('id', { count: 'exact', head: true })
    .eq('is_deleted', false)
    .or(`created_at.gt."${createdAt}",and(created_at.eq."${createdAt}",id.lt.${commentId})`);
  if (error) console.error('[getCommentPage]', error);
  return Math.floor((count ?? 0) / ADMIN_PAGE_SIZE) + 1;
}

export async function searchAdmin(
  query: string,
  type: SearchType,
  page: number,
): Promise<SearchResult | null> {
  await connection();
  const admin = await requireAdmin();
  if (!admin) return null;

  const { data, error } = await admin.supabase.rpc('admin_search_all', {
    p_query: query,
    p_tab: type,
    p_limit: SEARCH_PAGE_SIZE,
    p_offset: (page - 1) * SEARCH_PAGE_SIZE,
  });
  const parsed = searchResponseSchema.safeParse(data);
  if (error || !parsed.success) {
    console.error('[searchAdmin]', error ?? parsed.error);
    return null;
  }

  const { counts, users, posts, comments } = parsed.data;
  return {
    counts,
    users: users.map((user) => ({
      id: user.id,
      name: toAuthorName(user.nickname),
      email: user.email ?? (user.status === 'withdrawn' ? '개인정보 삭제됨' : '-'),
      role: toUserRole(user.role),
      status: user.status,
      suspendedDuration: toSuspensionDuration(user.suspended_duration),
      isMe: user.id === admin.user.id,
      joinedAt: formatKoreanDate(user.created_at),
      postCount: user.post_count,
    })),
    posts: posts.map((post) =>
      toAdminPost(
        post,
        [post.category_name, post.work_type_name],
        toAuthorName(post.author_nickname, post.author_is_suspended === true),
      ),
    ),
    comments: comments.map((comment) => ({
      id: comment.id,
      content: comment.content,
      kind: comment.parent_id === null ? '댓글' : '답글',
      isEdited: comment.is_edited,
      authorName: toAuthorName(comment.author_nickname),
      postId: null,
      postTitle: comment.post_title || '제목 없음',
      createdAt: formatKoreanDate(comment.created_at),
    })),
  };
}

export async function getUserProfile(userId: string) {
  await connection();
  const admin = await requireAdmin();
  return admin && getProfileById(admin.supabase, userId);
}

export async function getUserSchedules(userId: string) {
  await connection();
  const admin = await requireAdmin();
  return admin && getSchedulesByUser(admin.supabase, userId);
}

// 임시저장을 뺀 게시글과, 그 글로 계산한 Before & After 비교
export async function getUserGrowth(userId: string): Promise<UserGrowthData | null> {
  await connection();
  const admin = await requireAdmin();
  if (!admin) return null;

  const [posts, comparisons, workTypes] = await Promise.all([
    admin.supabase
      .from('posts')
      .select('id, title, content_text, visibility, published_at, created_at, work_types(name)')
      .eq('author_id', userId)
      .eq('status', 'published'),
    admin.supabase
      .from('comparisons')
      .select('id, before_start_date, before_end_date, after_start_date, after_end_date, summary')
      .eq('user_id', userId)
      .order('created_at')
      .order('id'),
    admin.supabase.from('work_types').select('name').order('sort_order'),
  ]);
  if (posts.error || comparisons.error || workTypes.error) {
    console.error('[getUserGrowth]', posts.error ?? comparisons.error ?? workTypes.error);
    return null;
  }

  const growthPosts = posts.data
    .map((post) => ({
      id: post.id,
      title: post.title || '제목 없음',
      date: formatKoreanDate(post.published_at ?? post.created_at).replaceAll('.', '-'),
      workType: post.work_types?.name ?? '기타',
      isPublic: post.visibility === 'public',
      description: (post.content_text ?? '').trim().slice(0, TIMELINE_TEXT_LENGTH),
    }))
    .sort((a, b) => a.date.localeCompare(b.date) || a.id - b.id);

  const workTypeNames = workTypes.data.map(({ name }) => name);

  return {
    posts: growthPosts,
    comparisons: comparisons.data.map((row, i) =>
      toGrowthComparison(row, i, growthPosts, workTypeNames),
    ),
  };
}

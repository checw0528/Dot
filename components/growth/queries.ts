import 'server-only';

import { connection } from 'next/server';

import { createClient } from '@/lib/supabase/server';

import { getPeriodStats } from './growth-stats';

import type { Comparison, GrowthPost } from './types';

const DESCRIPTION_MAX_LENGTH = 40;
const NO_WORK_TYPE = '기타';

// 서버는 UTC로 돌기 때문에 한국 날짜(YYYY-MM-DD)로 바꾼다.
const koreaDateFormat = new Intl.DateTimeFormat('sv-SE', { timeZone: 'Asia/Seoul' });

// 내가 게시한 글(비공개 포함, 임시저장 제외)을 오래된 순서로 불러온다.
async function getMyPosts(userId: string): Promise<GrowthPost[]> {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from('posts')
    .select('id, title, content_text, visibility, published_at, created_at, work_types(name)')
    .eq('author_id', userId)
    .eq('status', 'published')
    .order('published_at')
    .order('id');
  if (error) throw new Error('성장 기록을 불러오지 못했습니다.', { cause: error });

  return data.map((post) => ({
    id: post.id,
    date: koreaDateFormat.format(new Date(post.published_at ?? post.created_at)),
    title: post.title ?? '제목 없음',
    workType: post.work_types?.name ?? NO_WORK_TYPE,
    isPublic: post.visibility === 'public',
    description: (post.content_text ?? '').trim().slice(0, DESCRIPTION_MAX_LENGTH),
  }));
}

async function getWorkTypeNames() {
  const supabase = await createClient();
  const { data, error } = await supabase.from('work_types').select('name').order('sort_order');
  if (error) {
    console.error('[getWorkTypeNames]', error);
    return [];
  }
  return data.map(({ name }) => name);
}

async function getComparisonRows(userId: string) {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from('comparisons')
    .select('id, before_start_date, before_end_date, after_start_date, after_end_date, summary')
    .eq('user_id', userId)
    .order('created_at')
    .order('id');
  if (error) throw new Error('비교 기록을 불러오지 못했습니다.', { cause: error });
  return data;
}

// userId는 profiles.id다. 통계는 불러온 게시글로 계산한다.
export async function getGrowthData(userId: string) {
  await connection(); // 사람마다 다른 데이터라 미리 만들어 두지 않고 요청이 올 때 읽는다
  const [posts, workTypes, rows] = await Promise.all([
    getMyPosts(userId),
    getWorkTypeNames(),
    getComparisonRows(userId),
  ]);

  const comparisons = rows.map((row, index): Comparison => ({
    id: row.id,
    name: `비교 ${index + 1}`,
    before: getPeriodStats(posts, workTypes, {
      startDate: row.before_start_date,
      endDate: row.before_end_date,
    }),
    after: getPeriodStats(posts, workTypes, {
      startDate: row.after_start_date,
      endDate: row.after_end_date,
    }),
    changeSummary: row.summary ?? '',
  }));

  return {
    posts,
    workTypes,
    comparisons,
    summary: { postCount: posts.length, latestDate: posts.at(-1)?.date ?? null },
  };
}

import 'server-only';

import { cache } from 'react';
import { redirect } from 'next/navigation';
import { connection } from 'next/server';

import { ROUTES } from '@/components/auth/auth-routes';
import { getCurrentUser } from '@/components/auth/get-current-user';
import { createClient } from '@/lib/supabase/server';

import { getTodayInKorea } from './calendar';
import { SCHEDULE_TYPES } from './schemas';

import type { SupabaseClient } from '@supabase/supabase-js';
import type { Database } from '@/types/database.types';
import type { Schedule } from './types';

type MySchedules = { schedules: Schedule[]; today: string };

// 한 사람의 일정을 날짜 순서로 불러온다. 관리자 화면도 같이 쓴다. 실패하면 null
export async function getSchedulesByUser(
  supabase: SupabaseClient<Database>,
  userId: string,
): Promise<Schedule[] | null> {
  const { data, error } = await supabase
    .from('schedules')
    .select('id, title, schedule_date, type, memo, is_completed')
    .eq('user_id', userId)
    .order('schedule_date')
    .order('id');
  if (error) {
    console.error('[getSchedulesByUser]', error);
    return null;
  }

  return data.map((row) => ({
    id: row.id,
    title: row.title,
    date: row.schedule_date,
    type: SCHEDULE_TYPES.find((type) => type === row.type) ?? 'other',
    memo: row.memo ?? '',
    isCompleted: row.is_completed,
  }));
}

// 내 일정을 날짜 순서로 불러온다. 달력과 다가오는 일정이 같이 써도 DB는 한 번만 조회한다.
// 실패하면 null: 일정 때문에 마이페이지 전체가 멈추지 않게 그 자리에만 안내를 보여준다
export const getMySchedules = cache(async (): Promise<MySchedules | null> => {
  await connection();
  const supabase = await createClient();
  const user = await getCurrentUser(supabase);
  if (!user) redirect(ROUTES.login);

  const schedules = await getSchedulesByUser(supabase, user.id);
  return schedules && { schedules, today: getTodayInKorea() };
});

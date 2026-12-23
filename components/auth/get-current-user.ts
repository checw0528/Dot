import type { SupabaseClient } from '@supabase/supabase-js';
import type { Database } from '@/types/database.types';

// 로그인한 사람. 로그인하지 않았으면 null
export async function getCurrentUser(supabase: SupabaseClient<Database>) {
  const { data, error } = await supabase.auth.getUser();
  // 로그인하지 않은 것도 오류로 오기 때문에 그 경우는 기록하지 않는다
  if (error && error.name !== 'AuthSessionMissingError') console.error('[getCurrentUser]', error);
  return data.user;
}

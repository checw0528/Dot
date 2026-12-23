import 'server-only';

import { getCurrentUser } from './get-current-user';

import type { SupabaseClient } from '@supabase/supabase-js';
import type { Database } from '@/types/database.types';

type ResetSession = { status: 'ready'; email: string } | { status: 'none' | 'password-login' };

// 재설정 메일의 링크로 들어온 사람인지 확인한다.
// 비밀번호로 로그인한 사람은 현재 비밀번호를 확인하는 /mypage/password에서 바꿔야 한다
export async function getResetSession(supabase: SupabaseClient<Database>): Promise<ResetSession> {
  const user = await getCurrentUser(supabase);
  if (!user?.email) return { status: 'none' };

  const { data, error } = await supabase.auth.getClaims();
  const methods = data?.claims.amr?.map((entry) =>
    typeof entry === 'string' ? entry : entry.method,
  );
  if (error || !methods?.length) {
    console.error('[getResetSession]', error ?? '로그인 방법을 알 수 없음');
    return { status: 'none' };
  }

  return methods.includes('password')
    ? { status: 'password-login' }
    : { status: 'ready', email: user.email };
}

import 'server-only';

import { getCurrentUser } from '@/components/auth/get-current-user';
import { createClient } from '@/lib/supabase/server';

// 관리자면 연결과 회원 정보를, 아니면 null을 준다. 관리자용 조회와 저장은 모두 이 함수로 시작한다
export async function requireAdmin() {
  const supabase = await createClient();
  const user = await getCurrentUser(supabase);
  if (!user) return null;

  const { data: isAdmin, error } = await supabase.rpc('is_admin');
  if (error) console.error('[requireAdmin]', error);
  return isAdmin === true ? { supabase, user } : null;
}

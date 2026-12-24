import 'server-only';

import { createServerClient } from '@supabase/ssr';
import { cookies } from 'next/headers';
import { connection } from 'next/server';

import { getAuthCookieOptions, SESSION_ONLY_COOKIE } from './session-only';

import type { Database } from '@/types/database.types';

export async function createClient() {
  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

  if (!supabaseUrl || !supabaseAnonKey) {
    throw new Error(
      'Supabase 환경 변수(NEXT_PUBLIC_SUPABASE_URL, NEXT_PUBLIC_SUPABASE_ANON_KEY)가 설정되지 않았습니다.',
    );
  }

  // partialPrefetching 환경에서 Supabase 세션 만료 확인 시 Date.now() 프리렌더 오류를 방지합니다.
  await connection();
  const cookieStore = await cookies();

  return createServerClient<Database>(supabaseUrl, supabaseAnonKey, {
    cookies: {
      getAll() {
        return cookieStore.getAll();
      },
      setAll(cookiesToSet) {
        try {
          // 같은 요청에서 지운 쿠키도 빈 값으로 남으므로 has가 아니라 값으로 확인한다
          const isSessionOnly = cookieStore.get(SESSION_ONLY_COOKIE)?.value === '1';
          cookiesToSet.forEach(({ name, value, options }) => {
            cookieStore.set(name, value, getAuthCookieOptions(value, options, isSessionOnly));
          });
        } catch {
          // 서버 컴포넌트에서는 쿠키를 직접 쓸 수 없으므로 무시합니다.
          // 세션 쿠키 갱신은 루트 proxy.ts에서 처리합니다.
        }
      },
    },
  });
}

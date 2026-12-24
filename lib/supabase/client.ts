import { createBrowserClient, parseCookieHeader, serializeCookieHeader } from '@supabase/ssr';

import { getAuthCookieOptions, SESSION_ONLY_COOKIE } from './session-only';

import type { Database } from '@/types/database.types';

export function createClient() {
  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

  if (!supabaseUrl || !supabaseAnonKey) {
    throw new Error(
      'Supabase 환경 변수(NEXT_PUBLIC_SUPABASE_URL, NEXT_PUBLIC_SUPABASE_ANON_KEY)가 설정되지 않았습니다.',
    );
  }

  return createBrowserClient<Database>(supabaseUrl, supabaseAnonKey, {
    cookies: {
      getAll: getBrowserCookies,
      setAll(cookiesToSet) {
        // 브라우저 클라이언트는 한 번 만들어 계속 재사용하므로, 표시는 저장할 때마다 새로 읽는다
        const isSessionOnly = getBrowserCookies().some(
          ({ name, value }) => name === SESSION_ONLY_COOKIE && value === '1',
        );
        cookiesToSet.forEach(({ name, value, options }) => {
          document.cookie = serializeCookieHeader(
            name,
            value,
            getAuthCookieOptions(value, options, isSessionOnly),
          );
        });
      },
    },
  });
}

function getBrowserCookies() {
  // 서버에서 미리 그릴 때는 document가 없다
  if (typeof document === 'undefined') return [];
  return parseCookieHeader(document.cookie).map(({ name, value }) => ({
    name,
    value: value ?? '',
  }));
}

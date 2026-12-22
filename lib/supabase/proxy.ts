import { createServerClient } from '@supabase/ssr';
import type { NextRequest } from 'next/server';
import { NextResponse } from 'next/server';

import type { Database } from '@/types/database.types';

const POST_EDIT_PATH_REGEX = /^\/posts\/[^/]+\/edit(\/|$)/;
const CACHE_HEADERS = ['cache-control', 'expires', 'pragma'] as const;

function isApiPath(pathname: string) {
  return pathname === '/api' || pathname.startsWith('/api/');
}

function isProtectedPath(pathname: string) {
  return (
    pathname === '/mypage' ||
    pathname.startsWith('/mypage/') ||
    pathname === '/admin' ||
    pathname.startsWith('/admin/') ||
    pathname === '/posts/new' ||
    pathname.startsWith('/posts/new/') ||
    POST_EDIT_PATH_REGEX.test(pathname)
  );
}

function isGuestOnlyPath(pathname: string) {
  return pathname === '/login' || pathname === '/signup';
}

function isSuspendedPath(pathname: string) {
  return pathname === '/account/suspended' || pathname.startsWith('/account/suspended/');
}

function isSuspensionAllowedPath(pathname: string) {
  return (
    isSuspendedPath(pathname) ||
    pathname === '/terms' ||
    pathname === '/privacy' ||
    pathname === '/auth' ||
    pathname.startsWith('/auth/')
  );
}

function createRedirectResponse(url: URL, sourceResponse: NextResponse) {
  const redirectResponse = NextResponse.redirect(url);

  sourceResponse.cookies.getAll().forEach((cookie) => {
    redirectResponse.cookies.set(cookie);
  });

  CACHE_HEADERS.forEach((headerName) => {
    const headerValue = sourceResponse.headers.get(headerName);
    if (headerValue) {
      redirectResponse.headers.set(headerName, headerValue);
    }
  });

  return redirectResponse;
}

export async function updateSession(request: NextRequest) {
  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

  if (!supabaseUrl || !supabaseAnonKey) {
    throw new Error(
      'Supabase 환경 변수(NEXT_PUBLIC_SUPABASE_URL, NEXT_PUBLIC_SUPABASE_ANON_KEY)가 설정되지 않았습니다.',
    );
  }

  let supabaseResponse = NextResponse.next({
    request,
  });

  const supabase = createServerClient<Database>(supabaseUrl, supabaseAnonKey, {
    cookies: {
      getAll() {
        return request.cookies.getAll();
      },
      setAll(cookiesToSet, headers) {
        cookiesToSet.forEach(({ name, value }) => {
          request.cookies.set(name, value);
        });
        supabaseResponse = NextResponse.next({
          request,
        });
        cookiesToSet.forEach(({ name, value, options }) => {
          supabaseResponse.cookies.set(name, value, options);
        });
        Object.entries(headers).forEach(([key, value]) => {
          supabaseResponse.headers.set(key, value);
        });
      },
    },
  });

  // createServerClient 호출 직후 서버 검증(getUser)으로 세션을 갱신합니다.
  const {
    data: { user },
  } = await supabase.auth.getUser();

  const { pathname, search } = request.nextUrl;

  if (isApiPath(pathname)) {
    return supabaseResponse;
  }

  if (!user) {
    if (isProtectedPath(pathname)) {
      const loginUrl = request.nextUrl.clone();
      loginUrl.pathname = '/login';
      loginUrl.search = '';
      loginUrl.searchParams.set('next', `${pathname}${search}`);
      return createRedirectResponse(loginUrl, supabaseResponse);
    }

    if (isSuspendedPath(pathname)) {
      const loginUrl = request.nextUrl.clone();
      loginUrl.pathname = '/login';
      loginUrl.search = '';
      return createRedirectResponse(loginUrl, supabaseResponse);
    }

    return supabaseResponse;
  }

  const { data: isActive, error: activeError } = await supabase.rpc('is_active_user');

  if (activeError) {
    console.error('[proxy] is_active_user 확인 실패:', activeError);
    return supabaseResponse;
  }

  if (isActive === false) {
    if (!isSuspensionAllowedPath(pathname)) {
      const suspendedUrl = request.nextUrl.clone();
      suspendedUrl.pathname = '/account/suspended';
      suspendedUrl.search = '';
      return createRedirectResponse(suspendedUrl, supabaseResponse);
    }
    return supabaseResponse;
  }

  if (isGuestOnlyPath(pathname) || isSuspendedPath(pathname)) {
    const homeUrl = request.nextUrl.clone();
    homeUrl.pathname = '/';
    homeUrl.search = '';
    return createRedirectResponse(homeUrl, supabaseResponse);
  }

  return supabaseResponse;
}

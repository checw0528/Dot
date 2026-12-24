import { createServerClient } from '@supabase/ssr';
import { createClient as createSupabaseClient } from '@supabase/supabase-js';
import type { NextRequest } from 'next/server';
import { NextResponse } from 'next/server';

import { getAuthCookieOptions, SESSION_ONLY_COOKIE } from './session-only';
import {
  signOutSuspendedUser,
  SUSPENSION_NOTICE_COOKIE,
  SUSPENSION_NOTICE_OPTIONS,
} from './suspension-notice';

import type { Database } from '@/types/database.types';

const POST_EDIT_PATH_REGEX = /^\/posts\/[^/]+\/edit(\/|$)/;
const UUID_REGEX = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
const POST_IMAGE_API_PREFIX = '/api/images/';
const CACHE_HEADERS = ['cache-control', 'expires', 'pragma'] as const;

function isNextImagePath(pathname: string) {
  return pathname === '/_next/image' || pathname.startsWith('/_next/image/');
}

function parsePostImageRoute(
  rawUrl: string,
  origin: string,
): { isPostImage: false } | { isPostImage: true; imageId: string | null } {
  let parsedUrl: URL;
  try {
    parsedUrl = new URL(rawUrl, origin);
  } catch {
    return { isPostImage: false };
  }

  let normalizedPath: string;
  try {
    normalizedPath = decodeURIComponent(parsedUrl.pathname).replace(/\/{2,}/g, '/');
  } catch {
    return { isPostImage: true, imageId: null };
  }

  if (normalizedPath !== '/api/images' && !normalizedPath.startsWith(POST_IMAGE_API_PREFIX)) {
    return { isPostImage: false };
  }

  const candidate = normalizedPath.slice(POST_IMAGE_API_PREFIX.length).replace(/\/+$/, '');
  if (!UUID_REGEX.test(candidate)) {
    return { isPostImage: true, imageId: null };
  }

  return { isPostImage: true, imageId: candidate };
}

function imageNotFoundResponse() {
  return new NextResponse(null, {
    status: 404,
    headers: { 'Cache-Control': 'no-store' },
  });
}

async function handleNextImageRequest(
  request: NextRequest,
  supabaseUrl: string,
  supabaseAnonKey: string,
) {
  const rawUrl = request.nextUrl.searchParams.get('url');
  if (!rawUrl) {
    return NextResponse.next();
  }

  const target = parsePostImageRoute(rawUrl, request.nextUrl.origin);
  if (!target.isPostImage) {
    return NextResponse.next();
  }

  if (!target.imageId) {
    return imageNotFoundResponse();
  }

  // /_next/image 공유 캐시는 공개 게시된 글의 이미지만 허용합니다.
  // 비영속 anon 클라이언트로 검사해 응답에 세션 쿠키나 private 캐시 헤더가 섞이지 않게 합니다.
  const anonSupabase = createSupabaseClient<Database>(supabaseUrl, supabaseAnonKey, {
    auth: {
      autoRefreshToken: false,
      persistSession: false,
    },
  });

  const { data, error } = await anonSupabase
    .from('post_images')
    .select('id, posts!post_images_post_id_fkey!inner(status, visibility)')
    .eq('id', target.imageId)
    .eq('posts.status', 'published')
    .eq('posts.visibility', 'public')
    .maybeSingle();

  if (error) {
    console.error('[proxy] public post image check failed:', error);
    return imageNotFoundResponse();
  }

  if (!data) {
    return imageNotFoundResponse();
  }

  return NextResponse.next();
}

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

// 정지 안내를 아직 닫지 않았어도 다시 로그인하거나 비밀번호를 찾을 수 있게 둔다
function isAccountPath(pathname: string) {
  return (
    isGuestOnlyPath(pathname) || pathname === '/forgot-password' || pathname === '/reset-password'
  );
}

function createRedirectResponse(url: URL, sourceResponse: NextResponse) {
  return copyCookiesAndCacheHeaders(sourceResponse, NextResponse.redirect(url));
}

function createSuspendedRedirect(request: NextRequest, sourceResponse: NextResponse) {
  const suspendedUrl = request.nextUrl.clone();
  suspendedUrl.pathname = '/account/suspended';
  suspendedUrl.search = '';
  return createRedirectResponse(suspendedUrl, sourceResponse);
}

function copyCookiesAndCacheHeaders(sourceResponse: NextResponse, targetResponse: NextResponse) {
  sourceResponse.cookies.getAll().forEach((cookie) => {
    targetResponse.cookies.set(cookie);
  });

  CACHE_HEADERS.forEach((headerName) => {
    const headerValue = sourceResponse.headers.get(headerName);
    if (headerValue) {
      targetResponse.headers.set(headerName, headerValue);
    }
  });

  return targetResponse;
}

export async function updateSession(request: NextRequest) {
  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

  if (!supabaseUrl || !supabaseAnonKey) {
    throw new Error(
      'Supabase 환경 변수(NEXT_PUBLIC_SUPABASE_URL, NEXT_PUBLIC_SUPABASE_ANON_KEY)가 설정되지 않았습니다.',
    );
  }

  if (isNextImagePath(request.nextUrl.pathname)) {
    return await handleNextImageRequest(request, supabaseUrl, supabaseAnonKey);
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
        const isSessionOnly = request.cookies.get(SESSION_ONLY_COOKIE)?.value === '1';
        cookiesToSet.forEach(({ name, value, options }) => {
          supabaseResponse.cookies.set(
            name,
            value,
            getAuthCookieOptions(value, options, isSessionOnly),
          );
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
    // 정지되어 방금 로그아웃된 사람은 안내 화면을 닫을 때까지 어디로 가든 안내 화면을 보여줍니다.
    if (request.cookies.has(SUSPENSION_NOTICE_COOKIE)) {
      if (isSuspensionAllowedPath(pathname) || isAccountPath(pathname)) return supabaseResponse;

      return createSuspendedRedirect(request, supabaseResponse);
    }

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
    if (isProtectedPath(pathname)) {
      return new NextResponse('계정 상태를 확인하지 못했습니다. 잠시 후 다시 시도해 주세요.', {
        status: 503,
        headers: { 'Cache-Control': 'no-store' },
      });
    }
    return supabaseResponse;
  }

  if (isActive === false) {
    if (isSuspensionAllowedPath(pathname) && !isSuspendedPath(pathname)) return supabaseResponse;

    // 정지 정보를 쿠키에 담고 바로 로그아웃합니다. (명세 52)
    const notice = await signOutSuspendedUser(supabase);
    if (notice) {
      // 이미 안내 화면이면 다시 보내지 않고 이번 요청에서 바로 읽을 수 있게 요청 쿠키에도 담습니다.
      request.cookies.set(SUSPENSION_NOTICE_COOKIE, notice);
      supabaseResponse = copyCookiesAndCacheHeaders(
        supabaseResponse,
        NextResponse.next({ request }),
      );
      supabaseResponse.cookies.set(SUSPENSION_NOTICE_COOKIE, notice, SUSPENSION_NOTICE_OPTIONS);
      supabaseResponse.cookies.delete(SESSION_ONLY_COOKIE);
    }
    if (isSuspendedPath(pathname)) return supabaseResponse;

    return createSuspendedRedirect(request, supabaseResponse);
  }

  if (isGuestOnlyPath(pathname) || isSuspendedPath(pathname)) {
    const homeUrl = request.nextUrl.clone();
    homeUrl.pathname = '/';
    homeUrl.search = '';
    return createRedirectResponse(homeUrl, supabaseResponse);
  }

  return supabaseResponse;
}

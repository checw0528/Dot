import type { CookieOptions } from '@supabase/ssr';

// '로그인 상태 유지'를 체크하지 않고 로그인했다는 표시. 브라우저를 닫으면 로그인 쿠키와 함께 사라진다
export const SESSION_ONLY_COOKIE = 'dot-session-only';

// @supabase/ssr은 로그인 쿠키를 항상 400일로 저장한다. 표시가 있으면 기한을 빼서 브라우저를 닫을 때 지워지게 한다
export function getAuthCookieOptions(
  value: string,
  options: CookieOptions,
  isSessionOnly: boolean,
) {
  // 로그아웃처럼 쿠키를 지우는 요청(빈 값, maxAge 0)은 기한을 빼면 지워지지 않으므로 그대로 둔다
  const isRemoval = value === '' || (options.maxAge !== undefined && options.maxAge <= 0);
  if (!isSessionOnly || isRemoval) return options;

  return { ...options, maxAge: undefined, expires: undefined };
}

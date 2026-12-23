import type { EmailOtpType } from '@supabase/supabase-js';
import type { NextRequest } from 'next/server';
import { NextResponse } from 'next/server';

import { ROUTES } from '@/lib/routes';
import { createClient } from '@/lib/supabase/server';

const VALID_OTP_TYPES = new Set<EmailOtpType>([
  'signup',
  'invite',
  'magiclink',
  'recovery',
  'email_change',
  'email',
]);

function getSafeRedirectPath(nextParam: string | null, fallback: string) {
  if (!nextParam || !nextParam.startsWith('/') || nextParam.startsWith('//')) {
    return fallback;
  }

  const base = 'http://localhost';
  if (!URL.canParse(nextParam, base)) {
    return fallback;
  }

  const parsed = new URL(nextParam, base);
  if (parsed.origin !== base || parsed.pathname.startsWith('//')) {
    return fallback;
  }

  return `${parsed.pathname}${parsed.search}`;
}

function redirectNoStore(url: URL) {
  return NextResponse.redirect(url, {
    headers: { 'Cache-Control': 'no-store' },
  });
}

export async function GET(request: NextRequest) {
  const { searchParams, origin } = request.nextUrl;
  const code = searchParams.get('code');
  const tokenHash = searchParams.get('token_hash');
  const rawType = searchParams.get('type');
  const nextParam = searchParams.get('next');

  const defaultNext =
    rawType === 'signup' || rawType === 'email' ? ROUTES.feed : ROUTES.resetPassword;
  const redirectPath = getSafeRedirectPath(nextParam, defaultNext);

  const supabase = await createClient();

  if (code) {
    const { error } = await supabase.auth.exchangeCodeForSession(code);
    if (!error) {
      return redirectNoStore(new URL(redirectPath, origin));
    }
    console.error('[GET /auth/callback] exchangeCodeForSession failed', error);
  } else if (tokenHash && rawType && VALID_OTP_TYPES.has(rawType as EmailOtpType)) {
    const { error } = await supabase.auth.verifyOtp({
      type: rawType as EmailOtpType,
      token_hash: tokenHash,
    });
    if (!error) {
      return redirectNoStore(new URL(redirectPath, origin));
    }
    console.error('[GET /auth/callback] verifyOtp failed', error);
  }

  const loginUrl = new URL(ROUTES.login, origin);
  loginUrl.searchParams.set('error', 'auth_callback');
  return redirectNoStore(loginUrl);
}

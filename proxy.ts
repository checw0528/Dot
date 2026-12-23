import type { NextRequest } from 'next/server';

import { updateSession } from '@/lib/supabase/proxy';

export async function proxy(request: NextRequest) {
  return await updateSession(request);
}

export const config = {
  matcher: [
    /*
     * 정적 파일, 메타데이터 및 아이콘 요청을 제외한 모든 경로에 적용
     * (/_next/image는 비공개·임시저장 게시글 이미지 캐시 즉시 차단을 위해 포함)
     */
    '/((?!_next/static|favicon.ico|sitemap.xml|robots.txt|.*\\.(?:svg|png|jpg|jpeg|gif|webp|ico)$).*)',
  ],
};

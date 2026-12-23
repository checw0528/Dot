import { z } from 'zod';

import { POST_IMAGE_BUCKET } from '@/lib/constants';
import { createAdminClient } from '@/lib/supabase/admin';
import { createClient } from '@/lib/supabase/server';

const SIGNED_URL_SECONDS = 60;

function notFound() {
  return new Response(null, { status: 404, headers: { 'Cache-Control': 'no-store' } });
}

// 열람 권한은 RLS가 판단합니다. 볼 수 없는 글의 이미지는 조회되지 않아 404가 됩니다.
export async function GET(_request: Request, { params }: RouteContext<'/api/images/[imageId]'>) {
  const { imageId } = await params;
  if (!z.uuid().safeParse(imageId).success) return notFound();

  const supabase = await createClient();
  const { data: image, error } = await supabase
    .from('post_images')
    .select('storage_path, mime_type, posts!post_images_post_id_fkey(status, visibility)')
    .eq('id', imageId)
    .maybeSingle();
  if (error) console.error('[GET /api/images]', error);
  if (!image?.posts) return notFound();

  // 비공개 버킷은 서버 전용 클라이언트로만 읽을 수 있습니다. 열람 권한은 위 조회에서 확인했습니다.
  const { data: signed, error: signError } = await createAdminClient()
    .storage.from(POST_IMAGE_BUCKET)
    .createSignedUrl(image.storage_path, SIGNED_URL_SECONDS);
  if (signError) {
    console.error('[GET /api/images]', signError);
    return notFound();
  }

  // 서명된 주소가 밖으로 나가지 않도록, 이동시키지 않고 내용을 그대로 전달합니다.
  const file = await fetch(signed.signedUrl, { cache: 'no-store' });
  if (!file.ok || !file.body) return notFound();

  const isPublic = image.posts.status === 'published' && image.posts.visibility === 'public';
  return new Response(file.body, {
    headers: {
      'Content-Type': image.mime_type,
      'Cache-Control': isPublic ? 'public, max-age=0, must-revalidate' : 'private, no-store',
      'X-Content-Type-Options': 'nosniff',
    },
  });
}

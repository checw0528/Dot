import 'server-only';

import { POST_IMAGE_BUCKET } from '@/lib/constants';
import { createAdminClient } from '@/lib/supabase/admin';
import type { createClient } from '@/lib/supabase/server';

type SupabaseServerClient = Awaited<ReturnType<typeof createClient>>;

// Storage 파일은 cascade로 지워지지 않아 Storage API로 따로 지웁니다.
// 파일만 사라진 글이 남지 않도록, DB에서 지운 것을 확인한 뒤에 부르세요.
// 비공개 버킷이라 서버 전용 클라이언트를 씁니다. 게시글 관리 권한을 확인한 뒤에만 부르세요.
export async function removeStorageFiles(paths: string[]): Promise<boolean> {
  if (paths.length === 0) return true;
  const { data, error } = await createAdminClient().storage.from(POST_IMAGE_BUCKET).remove(paths);
  if (error) {
    console.error('[removeStorageFiles] 남은 파일', paths, error);
    return false;
  }
  // 이미 없는 파일은 지운 목록에서 빠집니다.
  if (data.length < paths.length) {
    console.error(`[removeStorageFiles] ${paths.length}개 중 ${data.length}개만 삭제됨`);
  }
  return true;
}

export async function removePostImages(
  supabase: SupabaseServerClient,
  images: { id: string; storage_path: string }[],
): Promise<boolean> {
  if (images.length === 0) return true;
  const { data: removed, error } = await supabase
    .from('post_images')
    .delete()
    .in(
      'id',
      images.map((image) => image.id),
    )
    .select('storage_path');
  if (error) {
    console.error('[removePostImages]', error);
    return false;
  }
  // 파일 정리에 실패해도 글에는 영향이 없어 기록만 남깁니다.
  await removeStorageFiles(removed.map((image) => image.storage_path));
  return true;
}

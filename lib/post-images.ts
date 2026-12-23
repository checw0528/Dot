import 'server-only';

import { POST_IMAGE_BUCKET } from '@/lib/constants';
import type { createClient } from '@/lib/supabase/server';

type SupabaseServerClient = Awaited<ReturnType<typeof createClient>>;

// Storage 파일은 cascade로 지워지지 않아 Storage API로 먼저 지웁니다.
export async function removeStorageFiles(
  supabase: SupabaseServerClient,
  paths: string[],
): Promise<boolean> {
  if (paths.length === 0) return true;
  const { data, error } = await supabase.storage.from(POST_IMAGE_BUCKET).remove(paths);
  if (error) {
    console.error('[removeStorageFiles]', error);
    return false;
  }
  // 권한이 없으면 에러 없이 지운 파일 목록만 비어서 옵니다.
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
  const isRemoved = await removeStorageFiles(
    supabase,
    images.map((image) => image.storage_path),
  );
  if (!isRemoved) return false;

  const { error } = await supabase
    .from('post_images')
    .delete()
    .in(
      'id',
      images.map((image) => image.id),
    );
  if (error) console.error('[removePostImages]', error);
  return !error;
}

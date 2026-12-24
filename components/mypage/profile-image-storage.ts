import { PROFILE_BUCKET } from '@/components/common/profile-asset';
import { createClient } from '@/lib/supabase/client';

import { IMAGE_EXTENSIONS } from './schemas';

// 브라우저에서 바로 올린다 (Server Action은 큰 파일을 받을 수 없다). 실패하면 null
export async function uploadProfileImage(userId: string, kind: 'avatar' | 'banner', file: File) {
  const path = `${userId}/${kind}-${crypto.randomUUID()}.${IMAGE_EXTENSIONS[file.type]}`;
  const { error } = await createClient()
    .storage.from(PROFILE_BUCKET)
    .upload(path, file, { contentType: file.type });
  if (error) {
    console.error('[uploadProfileImage]', error);
    return null;
  }
  return path;
}

export async function removeProfileImage(path: string) {
  const { error } = await createClient().storage.from(PROFILE_BUCKET).remove([path]);
  if (error) console.error('[removeProfileImage]', error);
}

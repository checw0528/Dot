import type { SupabaseClient } from '@supabase/supabase-js';
import type { Database } from '@/types/database.types';

export const PROFILE_BUCKET = 'profile-assets';

// DB에는 '<회원 id>/avatar-….webp' 같은 경로만 저장되어 있어서 화면에 쓸 주소로 바꾼다
export function getProfileAssetUrl(supabase: SupabaseClient<Database>, path: string | null) {
  if (!path) return null;
  return supabase.storage.from(PROFILE_BUCKET).getPublicUrl(path).data.publicUrl;
}

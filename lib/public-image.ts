import { PUBLIC_IMAGE_BUCKET } from '@/lib/constants';

export function getPublicImageUrl(path: string): string {
  const encodedPath = path.split('/').map(encodeURIComponent).join('/');
  return `${process.env.NEXT_PUBLIC_SUPABASE_URL}/storage/v1/object/public/${PUBLIC_IMAGE_BUCKET}/${encodedPath}`;
}

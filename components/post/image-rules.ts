import { MAX_GIF_SIZE, MAX_IMAGE_SIZE } from '@/lib/constants';

export const MAX_POST_IMAGES = 20;
export const POST_IMAGE_ACCEPT = '.jpg,.jpeg,.png,.webp,.gif';

const EXTENSIONS: Record<string, string> = {
  'image/jpeg': 'jpg',
  'image/png': 'png',
  'image/webp': 'webp',
  'image/gif': 'gif',
};

export function getImageError({ type, size }: { type: string; size: number }) {
  if (!(type in EXTENSIONS)) return 'jpg, png, webp, gif 형식만 올릴 수 있어요.';
  if (size === 0) return '비어 있는 파일은 올릴 수 없어요.';
  if (type === 'image/gif' && size > MAX_GIF_SIZE) return 'gif는 20MB까지 올릴 수 있어요.';
  if (type !== 'image/gif' && size > MAX_IMAGE_SIZE) return '이미지는 10MB까지 올릴 수 있어요.';
  return null;
}

export function detectImageType(bytes: Uint8Array) {
  const text = String.fromCharCode(...bytes);
  let mime = '';
  if (bytes[0] === 0xff && bytes[1] === 0xd8 && bytes[2] === 0xff) mime = 'image/jpeg';
  else if (text.startsWith('\x89PNG\r\n\x1a\n')) mime = 'image/png';
  else if (text.startsWith('GIF87a') || text.startsWith('GIF89a')) mime = 'image/gif';
  else if (text.startsWith('RIFF') && text.slice(8, 12) === 'WEBP') mime = 'image/webp';
  return mime ? { mime, extension: EXTENSIONS[mime] } : null;
}

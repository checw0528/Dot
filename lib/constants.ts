// Supabase Storage 버킷 이름. 대시보드의 실제 이름과 다르면 여기만 고치면 됩니다.
export const POST_IMAGE_BUCKET = 'post-images'; // 비공개: 게시글 이미지
export const PUBLIC_IMAGE_BUCKET = 'profile-assets'; // 공개: 프로필·네임카드 이미지

export const IMAGE_MB = 1024 * 1024;
export const MAX_IMAGE_SIZE = 10 * IMAGE_MB;
export const MAX_GIF_SIZE = 20 * IMAGE_MB;

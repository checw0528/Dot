import { z } from 'zod';

import { detectImageType, getImageError, MAX_POST_IMAGES } from '@/components/post/image-rules';
import { getCurrentUser } from '@/lib/auth';
import { POST_IMAGE_BUCKET } from '@/lib/constants';
import { removePostImages } from '@/lib/post-images';
import { createAdminClient } from '@/lib/supabase/admin';
import { createClient } from '@/lib/supabase/server';

const uploadSchema = z.object({
  postId: z.coerce.number().int().positive(),
  file: z.instanceof(File),
  isReplacing: z.literal('true').optional(),
});
const deleteSchema = z.object({
  postId: z.number().int().positive(),
  imageIds: z.array(z.uuid()).min(1).max(100),
});

function fail(message: string, status: number) {
  return Response.json({ ok: false, message }, { status });
}

async function getManageError(supabase: Awaited<ReturnType<typeof createClient>>, postId: number) {
  if (!(await getCurrentUser())) return fail('로그인이 필요해요.', 401);
  const { data, error } = await supabase.rpc('can_manage_post', { p_post_id: postId });
  if (error) console.error('[post-images] can_manage_post', error);
  return data === true ? null : fail('이 게시글을 수정할 권한이 없어요.', 403);
}

export async function POST(request: Request) {
  const formData = await request.formData().catch(() => null);
  const parsed = uploadSchema.safeParse(formData ? Object.fromEntries(formData) : null);
  if (!parsed.success) return fail('이미지를 읽지 못했어요. 다시 시도해 주세요.', 400);
  const { postId, file, isReplacing } = parsed.data;

  const supabase = await createClient();
  const manageError = await getManageError(supabase, postId);
  if (manageError) return manageError;

  // 브라우저가 알려 준 형식 대신 파일 내용으로 형식을 확인합니다.
  const imageType = detectImageType(new Uint8Array(await file.slice(0, 12).arrayBuffer()));
  const imageError = getImageError({ type: imageType?.mime ?? '', size: file.size });
  if (!imageType || imageError) return fail(imageError ?? '올릴 수 없는 파일이에요.', 400);

  const { count, error: countError } = await supabase
    .from('post_images')
    .select('id', { count: 'exact', head: true })
    .eq('post_id', postId);
  if (countError || count === null) {
    console.error('[POST /api/post-images]', countError);
    return fail('게시글을 확인하지 못했어요.', 500);
  }
  // DB도 20장까지만 허용합니다. 본문에서 뺀 이미지는 저장할 때 지워지므로 그때까지 함께 셉니다.
  // 교체할 때 원래 이미지를 먼저 지우면, 저장하지 않고 나갔을 때 게시된 글의 이미지가 깨지므로 안내만 합니다.
  if (count >= MAX_POST_IMAGES) {
    return fail(
      isReplacing
        ? `이미지가 ${MAX_POST_IMAGES}장 모두 차서 바로 교체할 수 없어요. 바꿀 이미지를 삭제하고 저장한 뒤 '다시 시도'를 눌러 주세요.`
        : `이미지는 최대 ${MAX_POST_IMAGES}장까지 올릴 수 있어요. 필요 없는 이미지를 지우고 저장한 뒤 다시 올려 주세요.`,
      400,
    );
  }

  const storagePath = `${postId}/${crypto.randomUUID()}.${imageType.extension}`;
  // 비공개 버킷은 서버 전용 클라이언트로만 쓸 수 있습니다. 권한은 위에서 확인했습니다.
  const storage = createAdminClient().storage.from(POST_IMAGE_BUCKET);
  const { error: uploadError } = await storage.upload(storagePath, file, {
    contentType: imageType.mime,
  });
  if (uploadError) {
    console.error('[POST /api/post-images] upload', uploadError);
    return fail('이미지를 올리지 못했어요. 다시 시도해 주세요.', 500);
  }

  // 이미지 id는 DB가 만듭니다.
  const { data: image, error: insertError } = await supabase
    .from('post_images')
    .insert({
      post_id: postId,
      storage_path: storagePath,
      original_filename: file.name.slice(0, 255),
      mime_type: imageType.mime,
      file_size: file.size,
      sort_order: count,
    })
    .select('id')
    .single();
  if (insertError) {
    console.error('[POST /api/post-images] insert', insertError);
    const { error: rollbackError } = await storage.remove([storagePath]);
    if (rollbackError) console.error('[POST /api/post-images] rollback', rollbackError);
    return fail('이미지를 저장하지 못했어요. 다시 시도해 주세요.', 500);
  }

  return Response.json({ ok: true, image: { id: image.id, name: file.name, size: file.size } });
}

// 저장하지 않고 나갈 때, 이번에 새로 올린 이미지만 정리합니다.
export async function DELETE(request: Request) {
  const parsed = deleteSchema.safeParse(await request.json().catch(() => null));
  if (!parsed.success) return fail('요청 내용을 확인해 주세요.', 400);
  const { postId, imageIds } = parsed.data;

  const supabase = await createClient();
  const manageError = await getManageError(supabase, postId);
  if (manageError) return manageError;

  const { data: images, error } = await supabase
    .from('post_images')
    .select('id, storage_path')
    .eq('post_id', postId)
    .in('id', imageIds);
  if (error) {
    console.error('[DELETE /api/post-images]', error);
    return fail('이미지를 찾지 못했어요.', 500);
  }
  if (!(await removePostImages(supabase, images))) return fail('이미지를 지우지 못했어요.', 500);
  return Response.json({ ok: true });
}

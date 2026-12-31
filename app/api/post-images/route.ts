import { z } from 'zod';

import { detectImageType, getImageError, MAX_POST_IMAGES } from '@/components/post/image-rules';
import { getCurrentUser } from '@/lib/auth';
import { POST_IMAGE_BUCKET } from '@/lib/constants';
import { removePostImages } from '@/lib/post-images';
import { createAdminClient } from '@/lib/supabase/admin';
import { createClient } from '@/lib/supabase/server';

type SupabaseServerClient = Awaited<ReturnType<typeof createClient>>;
type StorageBucket = ReturnType<ReturnType<typeof createAdminClient>['storage']['from']>;

const MIME_EXTENSIONS = {
  'image/jpeg': 'jpg',
  'image/png': 'png',
  'image/webp': 'webp',
  'image/gif': 'gif',
};

const prepareSchema = z.object({
  postId: z.number().int().positive(),
  fileName: z.string().trim().min(1).max(255),
  fileSize: z.number().int().positive(),
  mimeType: z.enum(['image/jpeg', 'image/png', 'image/webp', 'image/gif']),
  isReplacing: z.boolean().optional(),
});
const completeSchema = z.object({
  postId: z.number().int().positive(),
  storagePath: z.string().min(1).max(512),
  fileName: z.string().trim().min(1).max(255),
  isReplacing: z.boolean().optional(),
});
const deleteSchema = z.object({
  postId: z.number().int().positive(),
  imageIds: z.array(z.uuid()).min(1).max(100),
});

function fail(message: string, status: number) {
  return Response.json({ ok: false, message }, { status });
}

async function getManageError(supabase: SupabaseServerClient, postId: number) {
  if (!(await getCurrentUser())) return fail('로그인이 필요해요.', 401);
  const { data, error } = await supabase.rpc('can_manage_post', { p_post_id: postId });
  if (error) console.error('[post-images] can_manage_post', error);
  return data === true ? null : fail('이 게시글을 수정할 권한이 없어요.', 403);
}

async function checkImageSlot(supabase: SupabaseServerClient, postId: number, isReplacing: boolean) {
  const { count, error: countError } = await supabase
    .from('post_images')
    .select('id', { count: 'exact', head: true })
    .eq('post_id', postId);
  if (countError || count === null) {
    console.error('[post-images] count', countError);
    return { error: fail('게시글을 확인하지 못했어요.', 500) };
  }
  // DB도 20장까지만 허용합니다. 본문에서 뺀 이미지는 저장할 때 지워지므로 그때까지 함께 셉니다.
  // 교체할 때 원래 이미지를 먼저 지우면, 저장하지 않고 나갔을 때 게시된 글의 이미지가 깨지므로 안내만 합니다.
  if (count >= MAX_POST_IMAGES) {
    const message = isReplacing
      ? `이미지가 ${MAX_POST_IMAGES}장 모두 차서 바로 교체할 수 없어요. 바꿀 이미지를 삭제하고 저장한 뒤 '다시 시도'를 눌러 주세요.`
      : `이미지는 최대 ${MAX_POST_IMAGES}장까지 올릴 수 있어요. 필요 없는 이미지를 지우고 저장한 뒤 다시 올려 주세요.`;
    return { error: fail(message, 400) };
  }
  return { count };
}

function isValidStoragePath(postId: number, storagePath: string) {
  return new RegExp(
    `^${postId}/[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}\\.(jpg|png|webp|gif)$`,
  ).test(storagePath);
}

async function inspectUploadedObject(storage: StorageBucket, storagePath: string) {
  const { data: signed, error } = await storage.createSignedUrl(storagePath, 30);
  if (error || !signed) return null;

  const res = await fetch(signed.signedUrl, {
    headers: { Range: 'bytes=0-11' },
    cache: 'no-store',
  }).catch(() => null);
  if (!res?.ok) return null;

  const bytes = new Uint8Array(await res.arrayBuffer());
  let size = 0;
  if (res.status === 206) {
    size = Number(res.headers.get('content-range')?.match(/\/(\d+)$/)?.[1]);
  } else if (res.status === 200) {
    size = Number(res.headers.get('content-length')) || bytes.length;
  }
  if (!Number.isSafeInteger(size) || size <= 0) return null;

  // Range 요청에 전체 파일이 반환돼도 형식 검사에는 앞 12바이트만 씁니다.
  return { bytes: bytes.subarray(0, 12), size };
}

export async function POST(request: Request) {
  const parsed = prepareSchema.safeParse(await request.json().catch(() => null));
  if (!parsed.success) return fail('이미지를 읽지 못했어요. 다시 시도해 주세요.', 400);
  const { postId, fileSize, mimeType, isReplacing } = parsed.data;

  const imageError = getImageError({ type: mimeType, size: fileSize });
  if (imageError) return fail(imageError, 400);

  const supabase = await createClient();
  const manageError = await getManageError(supabase, postId);
  if (manageError) return manageError;
  const slot = await checkImageSlot(supabase, postId, Boolean(isReplacing));
  if (slot.error) return slot.error;

  const storagePath = `${postId}/${crypto.randomUUID()}.${MIME_EXTENSIONS[mimeType]}`;
  const storage = createAdminClient().storage.from(POST_IMAGE_BUCKET);
  const { data: signed, error: signError } = await storage.createSignedUploadUrl(storagePath);
  if (signError || !signed) {
    console.error('[POST /api/post-images] sign', signError);
    return fail('이미지를 올리지 못했어요. 다시 시도해 주세요.', 500);
  }

  return Response.json({ ok: true, signedUrl: signed.signedUrl, storagePath, mimeType });
}

export async function PUT(request: Request) {
  const parsed = completeSchema.safeParse(await request.json().catch(() => null));
  if (!parsed.success) return fail('요청 내용을 확인해 주세요.', 400);
  const { postId, storagePath, fileName, isReplacing } = parsed.data;

  const supabase = await createClient();
  const manageError = await getManageError(supabase, postId);
  if (manageError) return manageError;
  if (!isValidStoragePath(postId, storagePath)) return fail('잘못된 이미지 경로예요.', 400);

  // 완료 요청을 다시 보냈을 때 이미 등록된 파일을 롤백으로 지우지 않습니다.
  const { data: existing, error: existingError } = await supabase
    .from('post_images')
    .select('id')
    .eq('storage_path', storagePath)
    .maybeSingle();
  if (existingError) {
    console.error('[PUT /api/post-images] existing', existingError);
    return fail('이미지를 확인하지 못했어요. 다시 시도해 주세요.', 500);
  }
  if (existing) return fail('이미 등록된 이미지예요.', 409);

  const storage = createAdminClient().storage.from(POST_IMAGE_BUCKET);
  const rollbackStorage = async () => {
    const { error: rollbackError } = await storage.remove([storagePath]);
    if (rollbackError) console.error('[PUT /api/post-images] rollback', rollbackError);
  };

  const inspected = await inspectUploadedObject(storage, storagePath);
  if (!inspected) return fail('업로드된 이미지를 찾지 못했어요. 다시 시도해 주세요.', 400);

  const imageType = detectImageType(inspected.bytes);
  const imageError = getImageError({ type: imageType?.mime ?? '', size: inspected.size });
  if (!imageType || imageError || !storagePath.endsWith(`.${imageType.extension}`)) {
    await rollbackStorage();
    return fail(imageError ?? '올릴 수 없는 파일이에요.', 400);
  }

  const { count, error: slotError } = await checkImageSlot(supabase, postId, Boolean(isReplacing));
  if (slotError) {
    await rollbackStorage();
    return slotError;
  }

  const name = fileName.slice(0, 255);
  const { data: image, error: insertError } = await supabase
    .from('post_images')
    .insert({
      post_id: postId,
      storage_path: storagePath,
      original_filename: name,
      mime_type: imageType.mime,
      file_size: inspected.size,
      sort_order: count,
    })
    .select('id')
    .single();
  if (insertError) {
    if (insertError.code === '23505') return fail('이미 등록된 이미지예요.', 409);
    console.error('[PUT /api/post-images] insert', insertError);
    await rollbackStorage();
    return fail('이미지를 저장하지 못했어요. 다시 시도해 주세요.', 500);
  }

  return Response.json({ ok: true, image: { id: image.id, name, size: inspected.size } });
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

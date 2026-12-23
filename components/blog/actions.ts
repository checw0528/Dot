'use server';

import { revalidatePath } from 'next/cache';
import { z } from 'zod';

import type { ActionResult } from '@/components/post/types';
import { getCurrentUser } from '@/lib/auth';
import { PUBLIC_IMAGE_BUCKET } from '@/lib/constants';
import { createClient } from '@/lib/supabase/server';

import { blogProfileSchema, type BlogProfile } from './schemas';

export async function saveBlogProfile(
  ownerId: string,
  profile: BlogProfile,
): Promise<ActionResult> {
  const user = await getCurrentUser();
  if (!user) return { ok: false, message: '로그인이 필요해요.' };
  if (!z.uuid().safeParse(ownerId).success || (user.id !== ownerId && !user.isAdmin)) {
    return { ok: false, message: '이 블로그를 수정할 권한이 없어요.' };
  }

  const parsed = blogProfileSchema.safeParse(profile);
  if (!parsed.success) {
    return {
      ok: false,
      message: '입력값을 확인해 주세요.',
      fieldErrors: z.flattenError(parsed.error).fieldErrors,
    };
  }
  const blog = parsed.data;

  const supabase = await createClient();
  const { data: previous, error: previousError } = await supabase
    .from('blog_profiles')
    .select('namecard_image_path')
    .eq('user_id', ownerId)
    .maybeSingle();
  if (previousError) {
    console.error('[saveBlogProfile]', previousError);
    return { ok: false, message: '블로그 소개를 불러오지 못했어요.' };
  }
  const oldPath = previous?.namecard_image_path ?? null;
  // 다른 사람의 파일 경로를 넣어 지우거나 보여주지 못하게 합니다.
  if (
    blog.namecardImagePath &&
    blog.namecardImagePath !== oldPath &&
    !blog.namecardImagePath.startsWith(`${ownerId}/`)
  ) {
    return { ok: false, message: '네임카드 이미지를 다시 올려 주세요.' };
  }

  const { error } = await supabase.from('blog_profiles').upsert(
    {
      user_id: ownerId,
      headline: blog.headline || null,
      introduction: blog.introduction || null,
      namecard_name: blog.namecardName || null,
      namecard_handle: blog.namecardHandle || null,
      namecard_education: blog.namecardEducation || null,
      namecard_target_job: blog.namecardTargetJob || null,
      namecard_image_path: blog.namecardImagePath,
      careers: blog.careers,
      skill_groups: blog.skillGroups,
      external_links: blog.externalLinks,
      contact_email: blog.contactEmail || null,
      contact_message: blog.contactMessage || null,
      updated_at: new Date().toISOString(),
    },
    { onConflict: 'user_id' },
  );
  if (error) {
    console.error('[saveBlogProfile]', error);
    return { ok: false, message: '블로그 소개를 저장하지 못했어요.' };
  }

  if (oldPath && oldPath !== blog.namecardImagePath) {
    const { error: removeError } = await supabase.storage
      .from(PUBLIC_IMAGE_BUCKET)
      .remove([oldPath]);
    if (removeError) console.error('[saveBlogProfile] 이전 이미지', removeError);
  }
  revalidatePath('/users/[nickname]', 'page');
  return { ok: true };
}

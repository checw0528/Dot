'use server';

import { revalidatePath } from 'next/cache';

import { saveSettingChanges } from './category-mutations';
import { requireAdmin } from './require-admin';
import { categorySettingsSchema, deleteTargetSchema, idSchema } from './schemas';

import type { ActionResult } from '@/components/auth/types';
import type { SaveResult } from './category-mutations';
import type { CategorySettingsInput } from './schemas';
import type { DeleteTarget } from './types';

type InUseResult = ActionResult | { ok: false; message: string; isInUse: true };
type SaveSettingsResult = (SaveResult & { ok: true }) | { ok: false; message: string };

const ADMIN_ONLY = { ok: false, message: '관리자만 할 수 있어요.' } as const;
const INVALID_INPUT = { ok: false, message: '입력값을 확인해 주세요.' } as const;

// 삭제를 누르는 순간 쓰는 게시글이 있는지 알려 준다. 실제 삭제는 저장할 때 한다
export async function checkSettingInUse(
  target: DeleteTarget,
  itemId: number,
): Promise<InUseResult> {
  const admin = await requireAdmin();
  if (!admin) return ADMIN_ONLY;

  const id = idSchema.safeParse(itemId);
  if (!id.success || !deleteTargetSchema.safeParse(target).success) return INVALID_INPUT;

  const countOnly = { count: 'exact', head: true } as const;
  const { count, error } =
    target === 'tool'
      ? await admin.supabase.from('post_tools').select('id', countOnly).eq('tool_id', id.data)
      : await admin.supabase
          .from('posts')
          .select('id', countOnly)
          .eq(target === 'category' ? 'category_id' : 'work_type_id', id.data);
  if (error) {
    console.error('[checkSettingInUse]', error);
    return { ok: false, message: '사용 중인지 확인하지 못했어요. 잠시 후 다시 시도해 주세요.' };
  }
  if (count) return { ok: false, message: '사용 중인 게시글이 있어요.', isInUse: true };
  return { ok: true };
}

// 일부가 실패해도 ok는 true이고, 실패한 이유는 messages에 담긴다
export async function saveCategorySettings(
  input: CategorySettingsInput,
): Promise<SaveSettingsResult> {
  const admin = await requireAdmin();
  if (!admin) return ADMIN_ONLY;

  const parsed = categorySettingsSchema.safeParse(input);
  if (!parsed.success) return { ok: false, message: parsed.error.issues[0].message };

  const result = await saveSettingChanges(admin.supabase, parsed.data);
  revalidatePath('/admin', 'layout'); // 일부만 저장됐을 때도 실제 값을 다시 보여준다
  return { ok: true, ...result };
}

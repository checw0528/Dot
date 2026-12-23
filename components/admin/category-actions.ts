'use server';

import { revalidatePath } from 'next/cache';

import { requireAdmin } from './require-admin';
import { idSchema, toolChangesSchema, toolSchema } from './schemas';

import type { ActionResult } from '@/components/auth/types';
import type { ToolChange, ToolInput } from './schemas';
import type { DeleteTarget } from './types';

type DeleteResult = ActionResult | { ok: false; message: string; isInUse: true };

const ADMIN_ONLY = { ok: false, message: '관리자만 할 수 있어요.' } as const;
const INVALID_INPUT = { ok: false, message: '입력값을 확인해 주세요.' } as const;
const FOREIGN_KEY_VIOLATION = '23503'; // 이 값을 쓰는 게시글이 있음
const UNIQUE_VIOLATION = '23505';

const TABLES = { category: 'categories', workType: 'work_types', tool: 'tools' } as const;

export async function deleteSetting(target: DeleteTarget, itemId: number): Promise<DeleteResult> {
  const admin = await requireAdmin();
  if (!admin) return ADMIN_ONLY;

  const id = idSchema.safeParse(itemId);
  if (!id.success || !(target in TABLES)) return INVALID_INPUT;

  const { data, error } = await admin.supabase
    .from(TABLES[target])
    .delete()
    .eq('id', id.data)
    .select('id');
  if (error?.code === FOREIGN_KEY_VIOLATION) {
    return { ok: false, message: '사용 중인 게시글이 있어요.', isInUse: true };
  }
  if (error || data.length === 0) {
    console.error('[deleteSetting]', error ?? '삭제된 항목이 없음');
    return { ok: false, message: '삭제하지 못했어요. 잠시 후 다시 시도해 주세요.' };
  }

  revalidatePath('/admin', 'layout');
  return { ok: true };
}

export async function addTool(input: ToolInput): Promise<ActionResult> {
  const admin = await requireAdmin();
  if (!admin) return ADMIN_ONLY;

  const parsed = toolSchema.safeParse(input);
  if (!parsed.success) return { ok: false, message: parsed.error.issues[0].message };

  const { error } = await admin.supabase.rpc('admin_save_tool', toRpcArgs(parsed.data));
  if (error) {
    if (error.code === UNIQUE_VIOLATION) return { ok: false, message: '이미 있는 도구예요.' };
    console.error('[addTool]', error);
    return { ok: false, message: '도구를 추가하지 못했어요. 잠시 후 다시 시도해 주세요.' };
  }

  revalidatePath('/admin', 'layout');
  return { ok: true };
}

export async function saveTools(changes: ToolChange[]): Promise<ActionResult> {
  const admin = await requireAdmin();
  if (!admin) return ADMIN_ONLY;

  const parsed = toolChangesSchema.safeParse(changes);
  if (!parsed.success) return { ok: false, message: parsed.error.issues[0].message };

  const results = await Promise.all(
    parsed.data.map((tool) =>
      admin.supabase.rpc('admin_save_tool', { p_tool_id: tool.id, ...toRpcArgs(tool) }),
    ),
  );
  revalidatePath('/admin', 'layout'); // 일부만 저장됐을 때도 실제 값을 다시 보여준다

  const failed = parsed.data.filter((_, i) => results[i].error);
  if (failed.length > 0) {
    console.error('[saveTools]', results.find(({ error }) => error)?.error);
    const names = failed.map(({ name }) => name).join(', ');
    return { ok: false, message: `저장하지 못한 도구가 있어요: ${names}` };
  }
  return { ok: true };
}

function toRpcArgs({ name, categoryIds, isActive, sortOrder }: ToolInput) {
  return {
    p_name: name,
    p_category_ids: categoryIds,
    p_is_active: isActive,
    p_sort_order: sortOrder,
  };
}

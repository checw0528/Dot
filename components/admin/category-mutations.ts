import 'server-only';

import type { createClient } from '@/lib/supabase/server';
import type { CategorySettingsInput, SettingChangeSet, ToolInput } from './schemas';
import type { DeleteTarget, SettingTarget } from './types';

type SupabaseServerClient = Awaited<ReturnType<typeof createClient>>;

export type SaveResult = { savedIds: Record<DeleteTarget, number[]>; messages: string[] };

const FOREIGN_KEY_VIOLATION = '23503'; // 이 값을 쓰는 게시글이 있음
const UNIQUE_VIOLATION = '23505';

const TABLES = { category: 'categories', workType: 'work_types', tool: 'tools' } as const;

// 관리자인지 확인한 뒤에만 부른다.
// 삭제 → 수정 → 추가 순서로 저장한다 (지운 이름을 새 항목에서 다시 쓸 수 있게).
// 하나가 실패해도 나머지는 저장하고, 실패한 항목은 화면에 남도록 성공한 id만 돌려준다
export async function saveSettingChanges(
  supabase: SupabaseServerClient,
  { category, workType, tool }: CategorySettingsInput,
): Promise<SaveResult> {
  const savedIds: SaveResult['savedIds'] = { category: [], workType: [], tool: [] };
  const messages: string[] = [];

  const run = async (
    target: DeleteTarget,
    item: { id: number; name: string },
    save: () => Promise<string | null>,
  ) => {
    const message = await save();
    if (message) messages.push(`${item.name}: ${message}`);
    else savedIds[target].push(item.id);
  };

  const removals = { tool: tool.removed, category: category.removed, workType: workType.removed };
  for (const target of ['tool', 'category', 'workType'] as const) {
    await Promise.all(
      removals[target].map((item) =>
        run(target, item, () => deleteSetting(supabase, target, item.id)),
      ),
    );
  }

  // 아래에서 수정·추가한 id도 savedIds에 담기므로, 지운 카테고리는 여기서 따로 적어 둔다
  const removedCategoryIds = [...savedIds.category];

  const saveGroup = async (target: SettingTarget, { changed, added }: SettingChangeSet) => {
    await Promise.all(
      changed.map((item) => run(target, item, () => updateSetting(supabase, target, item))),
    );
    await Promise.all(
      added.map((item) => run(target, item, () => insertSetting(supabase, target, item))),
    );
  };
  await Promise.all([saveGroup('category', category), saveGroup('workType', workType)]);

  // 방금 지운 카테고리는 도구의 소속 분야에서 뺀다
  const toSavedTool = (input: ToolInput): ToolInput => ({
    ...input,
    categoryIds: input.categoryIds.filter((id) => !removedCategoryIds.includes(id)),
  });
  await Promise.all(
    tool.changed.map((item) =>
      run('tool', item, () => saveTool(supabase, toSavedTool(item), item.id)),
    ),
  );
  await Promise.all(
    tool.added.map((item) => run('tool', item, () => saveTool(supabase, toSavedTool(item)))),
  );
  return { savedIds, messages };
}

// 아래 함수는 성공하면 null을, 실패하면 화면에 보여줄 이유를 돌려준다.
// 권한이 없으면 오류 없이 0줄이 바뀌므로 바뀐 줄이 있는지도 확인한다
async function deleteSetting(supabase: SupabaseServerClient, target: DeleteTarget, id: number) {
  const { data, error } = await supabase.from(TABLES[target]).delete().eq('id', id).select('id');
  if (error?.code === FOREIGN_KEY_VIOLATION) return '사용 중인 게시글이 있어 삭제하지 못했어요.';
  if (error || data.length === 0) {
    console.error('[deleteSetting]', error ?? '삭제된 항목이 없음');
    return '삭제하지 못했어요.';
  }
  return null;
}

async function updateSetting(
  supabase: SupabaseServerClient,
  target: SettingTarget,
  { id, name, sortOrder }: SettingChangeSet['changed'][number],
) {
  const { data, error } = await supabase
    .from(TABLES[target])
    .update({ name, sort_order: sortOrder })
    .eq('id', id)
    .select('id');
  if (error?.code === UNIQUE_VIOLATION) return '이미 있는 이름이에요.';
  if (error || data.length === 0) {
    console.error('[updateSetting]', error ?? '수정된 항목이 없음');
    return '수정하지 못했어요.';
  }
  return null;
}

async function insertSetting(
  supabase: SupabaseServerClient,
  target: SettingTarget,
  { name, slug, sortOrder }: SettingChangeSet['added'][number],
) {
  const { error } = await supabase
    .from(TABLES[target])
    .insert({ name, slug, sort_order: sortOrder });
  if (error?.code === UNIQUE_VIOLATION) return '이미 있는 이름이나 주소예요.';
  if (error) {
    console.error('[insertSetting]', error);
    return '추가하지 못했어요.';
  }
  return null;
}

async function saveTool(supabase: SupabaseServerClient, tool: ToolInput, id?: number) {
  if (tool.categoryIds.length === 0) return '소속 분야를 1개 이상 선택해 주세요.';
  const { error } = await supabase.rpc('admin_save_tool', {
    p_tool_id: id, // 없으면 새로 만든다
    p_name: tool.name,
    p_category_ids: tool.categoryIds,
    p_is_active: tool.isActive,
    p_sort_order: tool.sortOrder,
  });
  if (error?.code === UNIQUE_VIOLATION) return '이미 있는 도구예요.';
  if (error) {
    console.error('[saveTool]', error);
    return '저장하지 못했어요.';
  }
  return null;
}

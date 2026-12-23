import type { SupabaseClient } from '@supabase/supabase-js';

import type { Database } from '@/types/database.types';
import type { PostFormValues } from './types';

type ToolRow = { tool_id: number | null; custom_name: string | null };

const getKey = (row: ToolRow) =>
  row.tool_id ? `id:${row.tool_id}` : `name:${row.custom_name?.toLowerCase()}`;

// 바뀐 도구만 지우고 넣습니다. 넣다가 실패하면 지운 도구를 되돌려, 저장 실패로 기존 도구가 사라지지 않게 합니다.
export async function syncTools(
  supabase: SupabaseClient<Database>,
  postId: number,
  { toolIds, customTools }: Pick<PostFormValues, 'toolIds' | 'customTools'>,
) {
  const [tools, current] = await Promise.all([
    supabase.from('tools').select('id, name'),
    supabase.from('post_tools').select('id, tool_id, custom_name').eq('post_id', postId),
  ]);
  if (tools.error) return tools.error;
  if (current.error) return current.error;

  // 공용 목록에 이미 있는 이름을 직접 입력했으면 공용 도구로 연결합니다.
  const toolIdByName = new Map(tools.data.map((tool) => [tool.name.toLowerCase(), tool.id]));
  const wanted = new Map<string, ToolRow>();
  const want = (row: ToolRow) => {
    if (!wanted.has(getKey(row))) wanted.set(getKey(row), row);
  };
  toolIds.forEach((toolId) => want({ tool_id: toolId, custom_name: null }));
  customTools.forEach((name) => {
    const toolId = toolIdByName.get(name.toLowerCase());
    want(toolId ? { tool_id: toolId, custom_name: null } : { tool_id: null, custom_name: name });
  });

  const currentKeys = new Set(current.data.map(getKey));
  const removed = current.data.filter((row) => !wanted.has(getKey(row)));
  const added = [...wanted.values()].filter((row) => !currentKeys.has(getKey(row)));
  const toInsert = (rows: ToolRow[]) =>
    rows.map(({ tool_id, custom_name }) => ({ post_id: postId, tool_id, custom_name }));

  if (removed.length > 0) {
    const { error } = await supabase
      .from('post_tools')
      .delete()
      .in(
        'id',
        removed.map((row) => row.id),
      );
    if (error) return error;
  }
  if (added.length === 0) return null;
  const { error } = await supabase.from('post_tools').insert(toInsert(added));
  if (error && removed.length > 0) {
    const restored = await supabase.from('post_tools').insert(toInsert(removed));
    if (restored.error) console.error('[syncTools] 되돌리기', restored.error);
  }
  return error;
}

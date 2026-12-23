import 'server-only';

import { connection } from 'next/server';

import { requireAdmin } from './require-admin';

import type { NamedItem, Tool } from './types';

type CategorySettings = { categories: NamedItem[]; workTypes: NamedItem[]; tools: Tool[] };

export async function getCategorySettings(): Promise<CategorySettings | null> {
  await connection();
  const admin = await requireAdmin();
  if (!admin) return null;

  const { supabase } = admin;
  const [categories, workTypes, tools] = await Promise.all([
    supabase.from('categories').select('id, name').order('sort_order').order('id'),
    supabase.from('work_types').select('id, name').order('sort_order').order('id'),
    supabase
      .from('tools')
      .select('id, name, is_active, sort_order, category_tools(category_id)')
      .order('sort_order')
      .order('id'),
  ]);
  if (categories.error || workTypes.error || tools.error) {
    console.error('[getCategorySettings]', categories.error ?? workTypes.error ?? tools.error);
    return null;
  }

  return {
    categories: categories.data,
    workTypes: workTypes.data,
    tools: tools.data.map((tool) => ({
      id: tool.id,
      name: tool.name,
      categoryIds: tool.category_tools.map(({ category_id }) => category_id),
      isActive: tool.is_active,
      sortOrder: tool.sort_order,
    })),
  };
}

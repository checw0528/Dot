import 'server-only';

import { connection } from 'next/server';

import { requireAdmin } from './require-admin';

import type { Setting, Tool } from './types';

type CategorySettings = { categories: Setting[]; workTypes: Setting[]; tools: Tool[] };

const toSetting = (row: {
  id: number;
  name: string;
  slug: string;
  sort_order: number;
}): Setting => ({
  id: row.id,
  name: row.name,
  slug: row.slug,
  sortOrder: row.sort_order,
});

export async function getCategorySettings(): Promise<CategorySettings | null> {
  await connection();
  const admin = await requireAdmin();
  if (!admin) return null;

  const { supabase } = admin;
  const [categories, workTypes, tools] = await Promise.all([
    supabase
      .from('categories')
      .select('id, name, slug, sort_order')
      .order('sort_order')
      .order('id'),
    supabase
      .from('work_types')
      .select('id, name, slug, sort_order')
      .order('sort_order')
      .order('id'),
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
    categories: categories.data.map(toSetting),
    workTypes: workTypes.data.map(toSetting),
    tools: tools.data.map((tool) => ({
      id: tool.id,
      name: tool.name,
      categoryIds: tool.category_tools.map(({ category_id }) => category_id),
      isActive: tool.is_active,
      sortOrder: tool.sort_order,
    })),
  };
}

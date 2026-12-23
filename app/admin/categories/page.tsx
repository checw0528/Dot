import { AdminGate } from '@/components/admin/AdminGate';
import { AdminLoadError } from '@/components/admin/AdminLoadError';
import { getCategorySettings } from '@/components/admin/category-queries';
import { CategoryManager } from '@/components/admin/CategoryManager';

export default function AdminCategoriesPage() {
  return (
    <AdminGate>
      <CategorySettings />
    </AdminGate>
  );
}

async function CategorySettings() {
  const settings = await getCategorySettings();
  return settings ? <CategoryManager {...settings} /> : <AdminLoadError label="카테고리와 도구" />;
}

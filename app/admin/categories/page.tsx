import { AdminGate } from '@/components/admin/AdminGate';
import { AdminLoadError } from '@/components/admin/AdminLoadError';
import { getCategorySettings } from '@/components/admin/category-queries';
import { CategoryManager } from '@/components/admin/CategoryManager';
import { ResetOnHide } from '@/components/mypage/ResetOnHide';

export default function AdminCategoriesPage() {
  return (
    <AdminGate>
      <CategorySettings />
    </AdminGate>
  );
}

async function CategorySettings() {
  const settings = await getCategorySettings();
  if (!settings) return <AdminLoadError label="카테고리와 도구" />;

  return (
    <ResetOnHide>
      <CategoryManager {...settings} />
    </ResetOnHide>
  );
}

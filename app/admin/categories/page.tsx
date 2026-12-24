import { AdminGate } from '@/components/admin/AdminGate';
import { AdminListPage } from '@/components/admin/AdminListPage';
import { AdminLoadError } from '@/components/admin/AdminLoadError';
import { getCategorySettings } from '@/components/admin/category-queries';
import { CategoryManager } from '@/components/admin/CategoryManager';
import { ResetOnHide } from '@/components/mypage/ResetOnHide';
import { ROUTES } from '@/lib/routes';

import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: '카테고리 관리',
  description: '카테고리, 작업 유형, 사용 도구를 관리해요.',
};

export default function AdminCategoriesPage() {
  return (
    <AdminGate>
      <CategorySettings />
    </AdminGate>
  );
}

async function CategorySettings() {
  const settings = await getCategorySettings();
  if (!settings) {
    return (
      <AdminListPage currentHref={ROUTES.adminCategories}>
        <AdminLoadError label="카테고리와 도구 목록" />
      </AdminListPage>
    );
  }

  return (
    <ResetOnHide>
      <CategoryManager {...settings} />
    </ResetOnHide>
  );
}

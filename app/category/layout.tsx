import { Suspense } from 'react';

import { MainFeedFallback } from '@/components/main/MainFeedFallback';
import { MainFeedSection } from '@/components/main/MainFeedSection';

import type { ReactNode } from 'react';

type CategoryLayoutProps = {
  children: ReactNode;
};

// 뒤쪽 메인 화면과 Suspense를 page가 아니라 여기에 둔다.
// 그래야 카테고리를 바꿀 때 화면이 비지 않고, 새 목록이 준비될 때까지 보던 목록이 남는다.
export default function CategoryLayout({ children }: CategoryLayoutProps) {
  return (
    <>
      <Suspense fallback={<MainFeedFallback />}>
        <MainFeedSection />
      </Suspense>
      <Suspense>{children}</Suspense>
    </>
  );
}

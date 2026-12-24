import { Suspense } from 'react';

import { MainFeedFallback } from '@/components/main/MainFeedFallback';
import { MainFeedSection } from '@/components/main/MainFeedSection';

import type { ReactNode } from 'react';

type MainLayoutProps = {
  children: ReactNode;
};

// 메인 화면을 /feed와 /category가 같이 쓴다. (main) 폴더 이름은 주소에 나타나지 않는다.
// 팝업을 열고 닫아도 메인 화면이 그대로 남아, 하얗게 비거나 카드가 처음 자리로 돌아가지 않는다.
// 카테고리를 바꿀 때도 새 목록이 준비될 때까지 보던 목록이 남는다.
export default function MainLayout({ children }: MainLayoutProps) {
  return (
    <>
      <Suspense fallback={<MainFeedFallback />}>
        <MainFeedSection />
      </Suspense>
      <Suspense>{children}</Suspense>
    </>
  );
}

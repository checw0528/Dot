import type { Metadata } from 'next';
import { Suspense } from 'react';

import { MainFeedFallback } from '@/components/main/MainFeedFallback';
import { MainFeedSection } from '@/components/main/MainFeedSection';

export const metadata: Metadata = {
  title: '메인 피드',
  description: '다양한 분야의 포트폴리오를 카테고리별로 탐색해 보세요.',
};

type FeedPageProps = {
  searchParams: Promise<{ preview?: string | string[] }>;
};

export default function FeedPage({ searchParams }: FeedPageProps) {
  return (
    <Suspense fallback={<MainFeedFallback />}>
      <FeedContent searchParams={searchParams} />
    </Suspense>
  );
}

// 로그인 안내 팝업 확인용 주소: /feed?preview=login-modal
async function FeedContent({ searchParams }: FeedPageProps) {
  const { preview } = await searchParams;

  return <MainFeedSection isLoginModalOpen={preview === 'login-modal'} />;
}

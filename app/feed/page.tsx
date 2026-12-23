import { Suspense } from 'react';

import { MainFeedSection } from '@/components/main/MainFeedSection';

type FeedPageProps = {
  searchParams: Promise<{ preview?: string | string[] }>;
};

export default function FeedPage({ searchParams }: FeedPageProps) {
  return (
    <Suspense>
      <FeedContent searchParams={searchParams} />
    </Suspense>
  );
}

// 로그인 안내 팝업 확인용 주소: /feed?preview=login-modal
async function FeedContent({ searchParams }: FeedPageProps) {
  const { preview } = await searchParams;

  return <MainFeedSection isLoginModalOpen={preview === 'login-modal'} />;
}

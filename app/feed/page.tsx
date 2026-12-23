import { Suspense } from 'react';

import { MainFeed } from '@/components/main/MainFeed';
import { MOCK_CATEGORIES, MOCK_DEADLINE } from '@/components/main/mock-data';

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

// TODO: 로그인 기능을 연결하면 preview 대신 실제 로그인 상태를 넘긴다.
// 화면 확인용 주소: /feed, /feed?preview=member, /feed?preview=login-modal
async function FeedContent({ searchParams }: FeedPageProps) {
  const { preview } = await searchParams;

  return (
    <MainFeed
      categories={MOCK_CATEGORIES}
      deadline={MOCK_DEADLINE}
      isLoggedIn={preview === 'member'}
      isLoginModalOpen={preview === 'login-modal'}
    />
  );
}

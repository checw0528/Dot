import type { Metadata } from 'next';
import { Suspense } from 'react';

import { LoginRequiredModal } from '@/components/main/LoginRequiredModal';

export const metadata: Metadata = {
  title: '메인 피드',
  description: '다양한 분야의 포트폴리오를 카테고리별로 탐색해 보세요.',
};

type FeedPageProps = {
  searchParams: Promise<{ preview?: string | string[] }>;
};

// 메인 화면은 (main)/layout.tsx가 그린다. 여기서는 그 위에 뜨는 팝업만 맡는다.
export default function FeedPage({ searchParams }: FeedPageProps) {
  return (
    <Suspense>
      <LoginModalPreview searchParams={searchParams} />
    </Suspense>
  );
}

// 로그인 안내 팝업 확인용 주소: /feed?preview=login-modal
async function LoginModalPreview({ searchParams }: FeedPageProps) {
  const { preview } = await searchParams;

  return preview === 'login-modal' ? <LoginRequiredModal /> : null;
}

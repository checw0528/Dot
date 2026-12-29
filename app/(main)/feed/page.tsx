import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: '메인 피드',
  description: '다양한 분야의 포트폴리오를 카테고리별로 탐색해 보세요.',
};

// 메인 화면은 (main)/layout.tsx가 그린다. 팝업이 없는 주소라서 여기서는 그릴 것이 없다.
export default function FeedPage() {
  return null;
}

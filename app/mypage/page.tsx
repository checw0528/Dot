import { Suspense } from 'react';

import { MyPage } from '@/components/mypage/MyPage';

type MyPageRouteProps = {
  searchParams: Promise<{ preview?: string }>;
};

export default function MyPageRoute({ searchParams }: MyPageRouteProps) {
  return (
    <Suspense>
      <MyPagePreview searchParams={searchParams} />
    </Suspense>
  );
}

// 퍼블리싱 확인용: /mypage?preview=empty로 열면 좋아요 게시물이 없는 화면이 보인다
async function MyPagePreview({ searchParams }: MyPageRouteProps) {
  const { preview } = await searchParams;
  return <MyPage likedPosts={preview === 'empty' ? [] : undefined} />;
}

import { Suspense } from 'react';

import { MyPage } from '@/components/mypage/MyPage';
import { ProfileSavedToast } from '@/components/mypage/ProfileSavedToast';

type MyPageRouteProps = {
  searchParams: Promise<{ preview?: string; saved?: string }>;
};

export default function MyPageRoute({ searchParams }: MyPageRouteProps) {
  return (
    <Suspense>
      <MyPageWithParams searchParams={searchParams} />
    </Suspense>
  );
}

// 퍼블리싱 확인용: /mypage?preview=empty로 열면 좋아요 게시물이 없는 화면이 보인다
async function MyPageWithParams({ searchParams }: MyPageRouteProps) {
  const { preview, saved } = await searchParams;
  return (
    <>
      <MyPage likedPosts={preview === 'empty' ? [] : undefined} />
      {saved === 'profile' && <ProfileSavedToast />}
    </>
  );
}

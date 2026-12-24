import { Suspense } from 'react';

import { toPage } from '@/components/admin/search-params';
import { MyPage } from '@/components/mypage/MyPage';
import { ProfileSavedToast } from '@/components/mypage/ProfileSavedToast';

import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: '마이페이지',
  description: '내 프로필과 활동, 성장 기록, 일정을 한곳에서 관리해요.',
};

type MyPageRouteProps = {
  searchParams: Promise<{ likes?: string; comments?: string; saved?: string }>;
};

export default function MyPageRoute({ searchParams }: MyPageRouteProps) {
  return (
    <Suspense>
      <MyPageWithParams searchParams={searchParams} />
    </Suspense>
  );
}

async function MyPageWithParams({ searchParams }: MyPageRouteProps) {
  const { likes, comments, saved } = await searchParams;
  return (
    <>
      <MyPage pages={{ likes: toPage(likes), comments: toPage(comments) }} />
      {saved === 'profile' && <ProfileSavedToast />}
    </>
  );
}

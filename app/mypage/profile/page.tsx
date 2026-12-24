import { Suspense } from 'react';

import { MyPage } from '@/components/mypage/MyPage';
import { ProfileModal } from '@/components/mypage/ProfileModal';
import { getMyProfile } from '@/components/mypage/queries';
import { ResetOnHide } from '@/components/mypage/ResetOnHide';

import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: '프로필 설정',
  description: '닉네임, 프로필 이미지, 학력과 희망 직무를 수정해요.',
};

type ProfilePageProps = {
  searchParams: Promise<{ tab?: string; changed?: string }>;
};

export default function ProfilePage({ searchParams }: ProfilePageProps) {
  return (
    <>
      <MyPage />
      <Suspense>
        <ProfileModalWithTab searchParams={searchParams} />
      </Suspense>
    </>
  );
}

async function ProfileModalWithTab({ searchParams }: ProfilePageProps) {
  const { tab, changed } = await searchParams;
  const profile = await getMyProfile();

  return (
    <ResetOnHide>
      <ProfileModal
        profile={profile}
        activeTab={tab === 'decorate' || tab === 'account' ? tab : 'basic'}
        isPasswordChanged={changed === 'password'}
      />
    </ResetOnHide>
  );
}

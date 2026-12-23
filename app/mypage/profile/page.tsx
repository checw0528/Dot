import { Suspense } from 'react';

import { MyPage } from '@/components/mypage/MyPage';
import { ProfileModal } from '@/components/mypage/ProfileModal';
import { getMyProfile } from '@/components/mypage/queries';
import { ResetOnHide } from '@/components/mypage/ResetOnHide';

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

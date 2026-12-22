import { Suspense } from 'react';

import {
  MOCK_AVATAR_UPLOAD_ERROR,
  MOCK_BANNER_UPLOADING,
  MOCK_PROFILE,
} from '@/components/mypage/mock-data';
import { MyPage } from '@/components/mypage/MyPage';
import { ProfileModal } from '@/components/mypage/ProfileModal';

type ProfilePageProps = {
  searchParams: Promise<{ tab?: string; changed?: string; preview?: string }>;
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

// 퍼블리싱 확인용: ?tab=decorate&preview=upload로 열면 업로드 중·실패 모양이 보인다
async function ProfileModalWithTab({ searchParams }: ProfilePageProps) {
  const { tab, changed, preview } = await searchParams;
  const isUploadPreview = preview === 'upload';

  return (
    <ProfileModal
      profile={MOCK_PROFILE}
      activeTab={tab === 'decorate' || tab === 'account' ? tab : 'basic'}
      bannerUpload={isUploadPreview ? MOCK_BANNER_UPLOADING : undefined}
      avatarUpload={isUploadPreview ? MOCK_AVATAR_UPLOAD_ERROR : undefined}
      isPasswordChanged={changed === 'password'}
    />
  );
}

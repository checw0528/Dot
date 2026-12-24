'use client';

import { useState } from 'react';
import { UserCog } from 'lucide-react';

import { useAdminToast } from './AdminToastProvider';
import { UserProfileModal } from './UserProfileModal';

import type { ProfileInfo } from '@/components/mypage/types';

type EditProfileButtonProps = {
  profile: ProfileInfo;
};

export function EditProfileButton({ profile }: EditProfileButtonProps) {
  const [isOpen, setIsOpen] = useState(false);
  const showToast = useAdminToast();

  const handleSaved = () => {
    setIsOpen(false);
    showToast('프로필을 저장했어요.');
  };

  return (
    <>
      <button
        type="button"
        onClick={() => setIsOpen(true)}
        className="flex h-9.5 cursor-pointer items-center gap-1 rounded-(--radius-sm) border border-(--border-default) px-3.5 font-medium"
      >
        <UserCog className="size-3.5" />
        프로필 수정
      </button>
      {isOpen && (
        <UserProfileModal
          profile={profile}
          onSaved={handleSaved}
          onClose={() => setIsOpen(false)}
        />
      )}
    </>
  );
}

'use client';

import { useRef } from 'react';
import { X } from 'lucide-react';

import { ProfileCard, type AuthorProfile } from './ProfileCard';
import { AVATAR } from './post-styles';

type ProfileButtonProps = {
  profile: AuthorProfile;
  isMe: boolean;
};

export function ProfileButton({ profile, isMe }: ProfileButtonProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);

  const handleOpen = () => dialogRef.current?.showModal();
  const handleClose = () => dialogRef.current?.close();

  return (
    <>
      <button
        type="button"
        aria-label="프로필 보기"
        className={`${AVATAR} cursor-pointer`}
        onClick={handleOpen}
      >
        프로필
      </button>
      <dialog
        ref={dialogRef}
        aria-label="프로필"
        className="m-auto w-full max-w-147 rounded-(--radius-md) bg-(--bg-default) backdrop:bg-black/40"
      >
        <div className="flex justify-end p-(--space-sm) pb-0">
          <button type="button" aria-label="닫기" className="cursor-pointer" onClick={handleClose}>
            <X className="size-4" />
          </button>
        </div>
        <ProfileCard profile={profile} isMe={isMe} />
      </dialog>
    </>
  );
}

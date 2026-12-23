'use client';

import { useLayoutEffect, useRef } from 'react';
import Image from 'next/image';

import { getPublicImageUrl } from '@/lib/public-image';

import { ProfileCard, type AuthorProfile } from './ProfileCard';
import { AVATAR } from './post-styles';

// 프로필 사진이나 이름을 누르면 팝업이 열립니다. isMe=true 는 내 프로필, false 는 타인 프로필
type PostProfileButtonProps = {
  profile: AuthorProfile;
  isMe: boolean;
};

export function PostProfileButton({ profile, isMe }: PostProfileButtonProps) {
  const dialog = useRef<HTMLDialogElement>(null);
  const close = () => dialog.current?.close();

  // 카드의 링크로 이동했다가 돌아왔을 때 카드가 열려 있지 않게 합니다.
  useLayoutEffect(() => {
    const element = dialog.current;
    return () => element?.close();
  }, []);

  return (
    <>
      <button
        type="button"
        aria-label={`${profile.nickname} 프로필 보기`}
        className="flex min-w-0 cursor-pointer items-center gap-2 text-left"
        onClick={() => dialog.current?.showModal()}
      >
        <span className={AVATAR} style={{ position: 'relative', overflow: 'hidden' }}>
          {profile.avatarPath ? (
            <Image
              src={getPublicImageUrl(profile.avatarPath)}
              alt=""
              fill
              sizes="40px"
              style={{ objectFit: 'cover' }}
            />
          ) : (
            profile.nickname[0]
          )}
        </span>
        <span className="min-w-0">
          <span className="pd-name block">{profile.nickname}</span>
          {profile.desiredJob && <span className="pd-job block">{profile.desiredJob}</span>}
        </span>
      </button>
      <dialog
        ref={dialog}
        className="profile-dialog"
        aria-label="프로필"
        onClick={(event) => {
          // 카드 바깥(어두운 부분)을 누르면 닫기
          const target = event.target as HTMLElement;
          if (target === event.currentTarget || target.classList.contains('pc-wrap')) close();
        }}
      >
        <style>{`.profile-dialog { margin: auto; padding: 0; border: 0; max-width: 100vw; max-height: 100dvh; overflow: auto; background: transparent; } .profile-dialog::backdrop { background: rgb(0 0 0 / 0.4); }`}</style>
        <ProfileCard profile={profile} isMe={isMe} onClose={close} />
      </dialog>
    </>
  );
}

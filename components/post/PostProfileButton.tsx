'use client';

import { useRef } from 'react';

import { ProfileCard } from './ProfileCard';
import { AVATAR } from './post-styles';

// 프로필을 누르면 팝업이 열립니다. isMe=true 는 내 프로필, false 는 타인 프로필
export function PostProfileButton({ isMe }: { isMe: boolean }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const close = () => dialog.current?.close();

  return (
    <>
      <button type="button" aria-label="프로필 보기" className={AVATAR} style={{ cursor: 'pointer' }} onClick={() => dialog.current?.showModal()}>
        프로필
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
        <ProfileCard isMe={isMe} onClose={close} />
      </dialog>
    </>
  );
}

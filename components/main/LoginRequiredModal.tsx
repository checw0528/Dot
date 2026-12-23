'use client';

import { useState } from 'react';
import { LogIn, X } from 'lucide-react';

const LOGIN_FEATURES = ['마이페이지', '포트폴리오', '글쓰기'] as const;

type LoginFeature = (typeof LOGIN_FEATURES)[number];

type LoginRequiredModalProps = {
  feature?: LoginFeature;
};

// 렌더링되면 바로 열린다. Esc 키로도 닫힌다.
const openDialog = (dialog: HTMLDialogElement | null) => {
  if (dialog && !dialog.open) dialog.showModal();
};

export function LoginRequiredModal({ feature = '마이페이지' }: LoginRequiredModalProps) {
  const [isOpen, setIsOpen] = useState(true);

  const handleClose = () => setIsOpen(false);

  if (!isOpen) return null;

  return (
    <dialog
      ref={openDialog}
      onClose={handleClose}
      aria-labelledby="login-required-title"
      className="m-auto min-h-106.5 w-11/12 max-w-110 rounded-2xl border border-(--point-purple) bg-(--bg-default) p-(--space-md) text-(length:--fs-body-sub) leading-5.5 text-(--text-default) shadow-lg"
    >
      <button
        type="button"
        onClick={handleClose}
        aria-label="닫기"
        className="absolute top-(--space-xs) right-(--space-xs) grid size-8 cursor-pointer place-items-center rounded-full bg-(--bg-sub)"
      >
        <X className="size-3.5" aria-hidden />
      </button>

      <div className="flex gap-(--space-xs) pr-(--space-md) pl-(--space-xs)">
        <LogIn className="size-7 shrink-0" strokeWidth={1.25} aria-hidden />
        <div>
          <h2 id="login-required-title" className="text-(length:--fs-h3) leading-7 font-medium">
            로그인이 필요한 기능이에요
          </h2>
          <p className="text-(--text-sub)">로그인 후 개인 공간과 다양한 서비스를 이용해 보세요</p>
        </div>
      </div>

      <ul className="mt-(--space-sm) flex gap-(--space-xs) font-medium">
        {LOGIN_FEATURES.map((name) => (
          <li
            key={name}
            data-active={name === feature || undefined}
            className="flex h-7 items-center rounded-full border border-(--text-muted) bg-(--bg-sub) px-(--space-sm) text-(--text-sub) data-active:border-(--point-purple-dark) data-active:bg-(--point-purple-dark) data-active:text-(--text-inverse)"
          >
            {name}
          </li>
        ))}
      </ul>

      <div className="mt-(--space-sm) rounded-lg border border-(--point-purple) bg-(--bg-sub) p-(--space-xs)">
        <p>비회원은 피드·포트폴리오 상세·개인 블로그를 둘러볼 수 있어요. 로그인하면</p>
        <ol className="mt-(--space-xs) list-inside list-decimal text-(--text-sub)">
          <li>내 작업물과 성장 기록을 관리하고</li>
          <li>좋아요, 댓글로 소통하며</li>
          <li>새 글을 작성할 수 있어요.</li>
        </ol>
      </div>

      {/* TODO: lib/routes.ts가 생기면 ROUTES.signup, ROUTES.login 링크로 바꾼다. */}
      <div className="mt-(--space-sm) grid grid-cols-2 gap-(--space-xs) font-medium text-(--text-inverse)">
        <button
          type="button"
          className="cursor-pointer rounded-(--radius-sm) bg-(--point-purple) py-(--space-xs)"
        >
          회원가입
        </button>
        <button
          type="button"
          className="cursor-pointer rounded-(--radius-sm) bg-(--button-primary) py-(--space-xs)"
        >
          로그인하기
        </button>
      </div>
      <p className="type-caption mt-(--space-xs) text-center">
        계정이 없다면 회원가입을 진행해 주세요.
      </p>
    </dialog>
  );
}

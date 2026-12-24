'use client';

import { useState, useTransition } from 'react';

import { sendPasswordResetEmail } from '@/components/auth/actions';
import { runAction } from '@/components/auth/run-action';

import type { ActionResult } from '@/components/auth/types';

type ResetMailButtonProps = {
  email: string;
};

// 누르면 가입한 이메일로 재설정 메일을 바로 보낸다. 보낸 뒤에는 안내 문구로 바뀐다
export function ResetMailButton({ email }: ResetMailButtonProps) {
  const [result, setResult] = useState<ActionResult | null>(null);
  const [isPending, startSending] = useTransition();

  const handleClick = () => {
    const formData = new FormData();
    formData.set('email', email);
    startSending(async () => {
      setResult(await runAction(() => sendPasswordResetEmail(null, formData)));
    });
  };

  if (result?.ok) {
    return (
      <p role="status" className="wrap-anywhere">
        {email}로 재설정 링크를 보냈어요. 이 브라우저에서 메일의 링크를 열어 주세요.
      </p>
    );
  }

  return (
    <>
      <button
        type="button"
        onClick={handleClick}
        disabled={isPending}
        className="cursor-pointer text-(--point-purple-dark) disabled:cursor-default disabled:opacity-60"
      >
        {isPending ? '보내는 중이에요' : '이메일로 재설정 링크 받기'}
      </button>
      {!isPending && result && (
        <p role="alert" className="w-full text-(--point-error)">
          {result.message}
        </p>
      )}
    </>
  );
}

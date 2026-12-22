'use client';

import { useRef, useState, useTransition } from 'react';

import { checkNickname } from './actions';
import { FieldError } from './FieldError';

type NicknameFieldProps = {
  errorMessage?: string;
  onErrorChange: (messages: string[] | undefined) => void;
};

export function NicknameField({ errorMessage, onErrorChange }: NicknameFieldProps) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [isAvailable, setIsAvailable] = useState(false);
  const [isChecking, startChecking] = useTransition();

  const handleCheck = () => {
    const nickname = inputRef.current?.value ?? '';
    startChecking(async () => {
      const result = await checkNickname(nickname);
      if (inputRef.current?.value !== nickname) return; // 확인하는 사이에 고쳤으면 무시
      setIsAvailable(result.ok);
      onErrorChange(result.ok ? undefined : (result.fieldErrors?.nickname ?? [result.message]));
    });
  };

  return (
    <div className="flex flex-col gap-1">
      <label htmlFor="nickname" className="leading-5 font-bold text-(--text-sub)">
        닉네임
      </label>
      <div className="flex gap-(--space-xs)">
        <input
          ref={inputRef}
          id="nickname"
          name="nickname"
          type="text"
          autoComplete="nickname"
          placeholder="예: seoyeon_ux"
          onChange={() => setIsAvailable(false)}
          aria-invalid={errorMessage ? true : undefined}
          aria-describedby={errorMessage ? 'nickname-error' : 'nickname-help'}
          className="input aria-invalid:bg-(--point-error-bg)!"
        />
        <button
          type="button"
          onClick={handleCheck}
          disabled={isChecking}
          className="shrink-0 cursor-pointer rounded-(--radius-sm) bg-(--point-purple) px-(--space-sm) leading-5 font-bold text-(--text-inverse) disabled:cursor-default disabled:opacity-60"
        >
          중복 확인
        </button>
      </div>
      {errorMessage ? (
        <FieldError id="nickname-error" message={errorMessage} />
      ) : (
        <p
          id="nickname-help"
          role="status"
          className="text-(length:--fs-caption) leading-4 text-(--text-sub)"
        >
          {isAvailable
            ? '사용할 수 있는 닉네임이에요.'
            : '닉네임은 개인 블로그 주소(/users/닉네임)로 사용돼요.'}
        </p>
      )}
    </div>
  );
}

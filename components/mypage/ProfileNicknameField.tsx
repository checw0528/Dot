'use client';

import { FieldError } from '@/components/auth/FieldError';
import { useNicknameCheck } from '@/components/auth/useNicknameCheck';

type ProfileNicknameFieldProps = {
  userId: string;
  defaultValue: string;
  errorMessage?: string;
  onErrorChange: (messages: string[] | undefined) => void;
};

export function ProfileNicknameField({
  userId,
  defaultValue,
  errorMessage,
  onErrorChange,
}: ProfileNicknameFieldProps) {
  const { inputRef, isAvailable, isChecking, handleCheck, handleEdit } = useNicknameCheck(
    onErrorChange,
    userId,
  );

  return (
    <div className="flex max-w-170 flex-col gap-1">
      <label htmlFor="profile-nickname" className="leading-5 font-bold">
        닉네임
      </label>
      <div className="flex gap-(--space-xs)">
        <input
          ref={inputRef}
          id="profile-nickname"
          name="nickname"
          type="text"
          defaultValue={defaultValue}
          placeholder="예: seoyeon_ux"
          onChange={handleEdit}
          aria-invalid={errorMessage ? true : undefined}
          aria-describedby="profile-nickname-help"
          className="input min-w-0 flex-1 aria-invalid:bg-(--point-error-bg)!"
        />
        <button
          type="button"
          onClick={handleCheck}
          disabled={isChecking}
          className="h-10.75 shrink-0 cursor-pointer rounded-(--radius-sm) bg-(--point-purple) px-5 text-(length:--fs-caption) leading-4 font-medium text-(--text-inverse) disabled:cursor-default disabled:opacity-60"
        >
          중복 확인
        </button>
      </div>
      {errorMessage ? (
        <FieldError id="profile-nickname-help" message={errorMessage} />
      ) : (
        <p
          id="profile-nickname-help"
          role="status"
          className="text-(length:--fs-caption) leading-4 font-medium text-(--text-sub)"
        >
          {isAvailable
            ? '사용할 수 있는 닉네임이에요.'
            : '닉네임을 바꾸면 개인 블로그 주소(/users/닉네임)도 함께 바뀌어요.'}
        </p>
      )}
    </div>
  );
}

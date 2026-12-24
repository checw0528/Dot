import { useRef, useState, useTransition } from 'react';

import { checkNickname } from './actions';
import { runAction } from './run-action';

// 회원가입과 프로필 설정이 같이 쓰는 닉네임 중복 확인. userId를 넘기면 그 회원이 지금 쓰는 닉네임은 허용한다
export function useNicknameCheck(
  onErrorChange: (messages: string[] | undefined) => void,
  userId?: string,
) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [isAvailable, setIsAvailable] = useState(false);
  const [isChecking, startChecking] = useTransition();

  const handleCheck = () => {
    const nickname = inputRef.current?.value ?? '';
    startChecking(async () => {
      const result = await runAction(() => checkNickname(nickname, userId));
      if (inputRef.current?.value !== nickname) return; // 확인하는 사이에 고쳤으면 무시
      setIsAvailable(result.ok);
      onErrorChange(result.ok ? undefined : (result.fieldErrors?.nickname ?? [result.message]));
    });
  };

  return {
    inputRef,
    isAvailable,
    isChecking,
    handleCheck,
    handleEdit: () => setIsAvailable(false),
  };
}

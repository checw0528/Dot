import { useEffect, useRef } from 'react';

// 입력 칸을 닫으면 결과가 있는 자리로 돌아간다. 눌렀던 버튼이 사라져 키보드 위치를 잃는 것도 막는다
export function useReturnFocus<T extends HTMLElement>(isOpen: boolean) {
  const targetRef = useRef<T>(null);
  const wasOpenRef = useRef(false);

  useEffect(() => {
    const target = targetRef.current;
    if (wasOpenRef.current && !isOpen && target) {
      target.focus({ preventScroll: true });
      if (target.getBoundingClientRect().top < 0) target.scrollIntoView();
    }
    wasOpenRef.current = isOpen;
  }, [isOpen]);

  return targetRef;
}

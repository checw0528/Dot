import { useEffect, useRef } from 'react';
import { useRouter } from 'next/navigation';

// TypeScript DOM 타입에 아직 없는 Navigation API 중 쓰는 부분만 적었습니다.
type TraverseEvent = Event & {
  navigationType: string;
  hashChange: boolean;
  destination: { key: string };
};
type NavigationApi = EventTarget & { traverseTo: (key: string) => void };

// 저장하지 않은 내용이 있을 때 링크·뒤로가기·새로고침으로 나가는 것을 막습니다.
export function useLeaveGuard(isDirty: boolean, onBlocked: (leave: () => void) => void) {
  const router = useRouter();
  const isAllowedRef = useRef(false);
  const onBlockedRef = useRef(onBlocked);
  useEffect(() => {
    onBlockedRef.current = onBlocked;
  }, [onBlocked]);

  useEffect(() => {
    if (!isDirty) return;
    isAllowedRef.current = false;

    const handleBeforeUnload = (event: BeforeUnloadEvent) => {
      if (!isAllowedRef.current) event.preventDefault();
    };
    const handleClick = (event: MouseEvent) => {
      if (isAllowedRef.current || event.button !== 0) return;
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      if (!(event.target instanceof Element) || event.target.closest('[contenteditable]')) return;
      const anchor = event.target.closest<HTMLAnchorElement>('a[href]');
      if (!anchor || anchor.target === '_blank' || anchor.origin !== location.origin) return;
      // 같은 화면 안에서 섹션으로 이동하는 링크(#소개 등)는 막지 않습니다.
      const isSamePage = anchor.pathname === location.pathname && anchor.search === location.search;
      if (isSamePage && anchor.hash) return;
      event.preventDefault();
      event.stopPropagation();
      const href = anchor.pathname + anchor.search + anchor.hash;
      onBlockedRef.current(() => router.push(href));
    };
    const navigation = (window as Window & { navigation?: NavigationApi }).navigation;
    const handleNavigate = (event: Event) => {
      const { navigationType, hashChange, destination } = event as TraverseEvent;
      if (isAllowedRef.current || navigationType !== 'traverse' || hashChange) return;
      if (!event.cancelable) return;
      event.preventDefault();
      onBlockedRef.current(() => navigation?.traverseTo(destination.key));
    };

    window.addEventListener('beforeunload', handleBeforeUnload);
    document.addEventListener('click', handleClick, true);
    navigation?.addEventListener('navigate', handleNavigate);
    return () => {
      window.removeEventListener('beforeunload', handleBeforeUnload);
      document.removeEventListener('click', handleClick, true);
      navigation?.removeEventListener('navigate', handleNavigate);
    };
  }, [isDirty, router]);

  // 확인을 받은 뒤에는 막지 않고 이동합니다.
  return (leave: () => void) => {
    isAllowedRef.current = true;
    leave();
  };
}

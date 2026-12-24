'use client';

import { useEffect } from 'react';

type ScrollToHashProps = {
  selectedId: number | null; // 고른 댓글이 바뀌면 다시 이동한다
};

// 목록을 불러오기 전에는 이동할 자리가 없어서, 다 나온 다음 주소의 #이 가리키는 곳으로 화면을 내린다
export function ScrollToHash({ selectedId }: ScrollToHashProps) {
  useEffect(() => {
    const target = document.getElementById(window.location.hash.slice(1));
    target?.scrollIntoView({ block: selectedId ? 'center' : 'start' });
  }, [selectedId]);

  return null;
}

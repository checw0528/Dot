'use client';

import { useEffect, useRef, useState } from 'react';

import { countPostView } from './actions';

type PostViewCountProps = { postId: number; initialCount: number; isCounted: boolean };

const DUPLICATE_MS = 1000;

// 미리 불러오기(prefetch)나 캐시와 상관없이, 화면이 실제로 열릴 때마다 한 번 집계합니다.
export function PostViewCount({ postId, initialCount, isCounted }: PostViewCountProps) {
  const [count, setCount] = useState(initialCount);
  const countedAtRef = useRef(0);

  useEffect(() => {
    // 개발 모드에서 effect가 연달아 두 번 실행되어도 한 번만 셉니다.
    if (!isCounted || Date.now() - countedAtRef.current < DUPLICATE_MS) return;
    countedAtRef.current = Date.now();
    countPostView(postId)
      .then((nextCount) => {
        if (nextCount !== null) setCount(nextCount);
      })
      .catch((error: unknown) => console.error('[PostViewCount]', error));
  }, [postId, isCounted]);

  return <span className="pd-views">조회 {count.toLocaleString('ko-KR')}</span>;
}

'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';

// 링크를 눌러 정지 안내로 넘어오면 헤더가 로그인한 모습 그대로라, 한 번 새로 불러와 비회원용으로 바꾼다
export function RefreshOnMount() {
  const router = useRouter();

  useEffect(() => {
    router.refresh();
  }, [router]);

  return null;
}

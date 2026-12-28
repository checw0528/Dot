'use client';

import { useEffect } from 'react';

const HEADER_HEIGHT_VAR = '--dtb-header-height';

// 공통 헤더 높이는 화면 폭과 권한(관리자 검색창)에 따라 달라서, 실제 높이를 CSS 변수로 알려줍니다.
// 헤더가 나중에 그려질 수 있어 스크롤할 때마다 다시 확인합니다.
export function HeaderOffset() {
  useEffect(() => {
    const root = document.documentElement;
    const updateHeight = () => {
      const header = document.querySelector<HTMLElement>('.header');
      if (header) root.style.setProperty(HEADER_HEIGHT_VAR, `${header.offsetHeight}px`);
    };

    updateHeight();
    window.addEventListener('scroll', updateHeight, { passive: true });
    window.addEventListener('resize', updateHeight);
    return () => {
      window.removeEventListener('scroll', updateHeight);
      window.removeEventListener('resize', updateHeight);
      root.style.removeProperty(HEADER_HEIGHT_VAR);
    };
  }, []);

  return null;
}

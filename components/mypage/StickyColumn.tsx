'use client';

import { useEffect, useRef } from 'react';

import type { ReactNode } from 'react';

type StickyColumnProps = {
  className?: string;
  children: ReactNode;
};

const HEADER_HEIGHT = 81; // 위에 붙어 있는 헤더 높이(px)
const MARGIN = 24; // 헤더 아래와 화면 아래 끝에서 띄우는 간격(px)

// 스크롤을 내리면 따라오는 칸. 화면보다 길면 맨 아래까지 보인 다음부터 따라온다
export function StickyColumn({ className = '', children }: StickyColumnProps) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const column = ref.current;
    if (!column) return;

    const updateTop = () => {
      const top = Math.min(
        HEADER_HEIGHT + MARGIN,
        window.innerHeight - column.offsetHeight - MARGIN,
      );
      column.style.top = `${top}px`;
    };

    const observer = new ResizeObserver(updateTop);
    observer.observe(column);
    window.addEventListener('resize', updateTop);
    return () => {
      observer.disconnect();
      window.removeEventListener('resize', updateTop);
    };
  }, []);

  return (
    <div ref={ref} className={`sticky self-start ${className}`}>
      {children}
    </div>
  );
}

'use client';

import { useEffect, useRef } from 'react';

import type { ReactNode } from 'react';

type StickyColumnProps = {
  className?: string;
  children: ReactNode;
};

const MARGIN = 24; // 화면 위아래 끝과의 간격(px)

// 스크롤을 내리면 따라오는 칸. 화면보다 길면 맨 아래까지 보인 다음부터 따라온다
export function StickyColumn({ className = '', children }: StickyColumnProps) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const column = ref.current;
    if (!column) return;

    const updateTop = () => {
      const top = Math.min(MARGIN, window.innerHeight - column.offsetHeight - MARGIN);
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

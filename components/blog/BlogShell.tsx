'use client';

import { useEffect, useState, type ReactNode } from 'react';

import { BLOG_CSS } from './blog-styles';

const FRAME_WIDTH = 1440;
const MOBILE_WIDTH = 850; // blog-styles의 @media 기준과 같은 값

export function BlogShell({ children }: { children: ReactNode }) {
  const [zoom, setZoom] = useState(1);

  // 데스크톱·태블릿은 피그마 프레임(1440px) 비율로 맞추고, 모바일은 글자가 작아지지 않게 그대로 둡니다.
  useEffect(() => {
    const fit = () => {
      const width = document.documentElement.clientWidth;
      setZoom(width <= MOBILE_WIDTH ? 1 : Math.min(1, width / FRAME_WIDTH));
    };
    fit();
    window.addEventListener('resize', fit);
    return () => window.removeEventListener('resize', fit);
  }, []);

  return (
    <main
      className="dtb-dot"
      style={{ zoom, width: '100%', maxWidth: FRAME_WIDTH, margin: '0 auto' }}
    >
      <style dangerouslySetInnerHTML={{ __html: BLOG_CSS }} />
      {children}
    </main>
  );
}

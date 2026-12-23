'use client';

import { useEffect, useState, type ReactNode } from 'react';

import { BLOG_CSS } from './blog-styles';

const FRAME_WIDTH = 1440;

export function BlogShell({ children }: { children: ReactNode }) {
  const [zoom, setZoom] = useState(1);

  // 피그마 프레임(1440px) 비율 그대로 화면 너비에 맞춥니다.
  useEffect(() => {
    const fit = () => setZoom(Math.min(1, document.documentElement.clientWidth / FRAME_WIDTH));
    fit();
    window.addEventListener('resize', fit);
    return () => window.removeEventListener('resize', fit);
  }, []);

  return (
    <main className="dtb-dot" style={{ zoom, width: '100%', maxWidth: FRAME_WIDTH, margin: '0 auto' }}>
      <style dangerouslySetInnerHTML={{ __html: BLOG_CSS }} />
      {children}
    </main>
  );
}

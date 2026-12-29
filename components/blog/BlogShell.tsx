import type { ReactNode } from 'react';

import { BLOG_CSS } from './blog-styles';
import { HeaderOffset } from './HeaderOffset';

export function BlogShell({ children }: { children: ReactNode }) {
  return (
    <main className="dtb-dot">
      <style dangerouslySetInnerHTML={{ __html: BLOG_CSS }} />
      <HeaderOffset />
      {children}
    </main>
  );
}

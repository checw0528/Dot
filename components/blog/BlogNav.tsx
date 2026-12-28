'use client';

import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';

type BlogNavProps = {
  backHref: string;
  backLabel: string;
  sections: { id: string; label: string }[];
};

export function BlogNav({ backHref, backLabel, sections }: BlogNavProps) {
  return (
    <div className="dtb-sub">
      <Link className="dtb-back" href={backHref}>
        <ArrowLeft style={{ display: 'inline' }} /> {backLabel}
      </Link>
      <nav aria-label="블로그 메뉴">
        {/* <a>로 이동하면 다른 화면에 갔다가 뒤로 왔을 때 화면이 바뀌지 않아 Link를 씁니다.
            Link는 같은 메뉴를 다시 누르면 움직이지 않아, 누를 때마다 직접 스크롤합니다. */}
        {sections.map(({ id, label }) => (
          <Link
            key={id}
            href={`#${id}`}
            onClick={() => document.getElementById(id)?.scrollIntoView()}
          >
            {label}
          </Link>
        ))}
      </nav>
    </div>
  );
}

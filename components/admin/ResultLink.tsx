import Link from 'next/link';

import type { ReactNode } from 'react';

type ResultLinkProps = {
  href: string;
  children: ReactNode;
};

// 검색 결과와 관리 목록에서 누를 수 있는 글자. 마우스가 없는 휴대폰에서도 알아보게 밑줄을 늘 보여준다
export function ResultLink({ href, children }: ResultLinkProps) {
  return (
    <Link
      href={href}
      className="underline decoration-(--text-muted) underline-offset-4 hover:text-(--text-link) hover:decoration-current"
    >
      {children}
    </Link>
  );
}

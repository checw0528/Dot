import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';

import type { ReactNode } from 'react';

type AuthLayoutProps = {
  backHref: string;
  children: ReactNode;
};

// 로그인·회원가입·비밀번호 화면이 같이 쓰는 회색 배경과 뒤로가기 버튼
export function AuthLayout({ backHref, children }: AuthLayoutProps) {
  return (
    <main className="flex flex-1 items-center justify-center bg-(--bg-sub) px-(--page-padding-x) py-(--space-lg)">
      <div className="relative flex w-full max-w-110 flex-col gap-(--space-sm)">
        <Link
          href={backHref}
          aria-label="뒤로가기"
          className="flex size-10 items-center justify-center rounded-(--radius-pill) border border-(--text-muted) bg-(--point-purple) text-(--text-inverse) md:absolute md:top-0 md:right-full md:mr-10"
        >
          <ArrowLeft className="size-4" />
        </Link>
        {children}
      </div>
    </main>
  );
}

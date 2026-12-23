import Link from 'next/link';
import { ShieldAlert } from 'lucide-react';

import { ROUTES } from './admin-routes';

// TODO: components/common/Forbidden이 만들어지면 그걸로 바꾼다
export function AdminForbidden() {
  return (
    <main className="mx-auto flex min-h-[calc(100dvh-10rem)] max-w-166 flex-col items-center justify-center gap-(--space-md) px-(--page-padding-x) text-center">
      <ShieldAlert className="size-10 text-(--point-purple-dark)" />
      <div className="flex flex-col gap-(--space-xs)">
        <h1 className="text-(length:--fs-h2) leading-9 font-bold">접근 권한이 없어요</h1>
        <p className="text-(length:--fs-body-sub) leading-5.5 text-(--text-sub)">
          관리자만 볼 수 있는 페이지예요.
        </p>
      </div>
      <Link
        href={ROUTES.home}
        className="flex h-10.5 items-center rounded-lg bg-(--bg-strong) px-(--space-md) text-(length:--fs-body-sub) leading-5 font-bold text-(--text-inverse)"
      >
        메인 피드로 나가기
      </Link>
    </main>
  );
}

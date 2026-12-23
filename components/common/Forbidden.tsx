import Link from 'next/link';
import { Lock } from 'lucide-react';

import { ROUTES } from '@/lib/routes';

export function Forbidden() {
  return (
    <main className="flex flex-1 flex-col items-center justify-center gap-(--space-sm) p-(--space-lg) text-center">
      <Lock className="size-8 text-(--text-muted)" />
      <h1 className="type-heading">볼 수 없는 페이지예요</h1>
      <p className="type-body text-(--text-sub)">비공개 글이거나 볼 수 있는 권한이 없어요.</p>
      <Link
        href={ROUTES.feed}
        className="rounded-(--radius-sm) bg-(--button-primary) px-(--space-md) py-(--space-xs) text-(--text-inverse)"
      >
        메인 피드로 나가기
      </Link>
    </main>
  );
}

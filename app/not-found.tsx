import { FileQuestion } from 'lucide-react';
import Link from 'next/link';

import { ROUTES } from '@/lib/routes';

export default function NotFound() {
  return (
    <main className="flex flex-1 flex-col items-center justify-center gap-(--space-sm) p-(--space-lg) text-center">
      <FileQuestion className="size-8 text-(--text-muted)" />
      <h1 className="type-heading">존재하지 않는 페이지예요</h1>
      <p className="type-body text-(--text-sub)">
        주소가 잘못되었거나 삭제·변경된 페이지일 수 있어요.
      </p>
      <Link
        href={ROUTES.feed}
        className="rounded-(--radius-sm) bg-(--button-primary) px-(--space-md) py-(--space-xs) text-(--text-inverse)"
      >
        메인 피드로 나가기
      </Link>
    </main>
  );
}

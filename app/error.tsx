'use client';

import { TriangleAlert } from 'lucide-react';
import Link from 'next/link';
import { useEffect } from 'react';

import { ROUTES } from '@/lib/routes';

type ErrorPageProps = {
  error: Error & { digest?: string };
  reset: () => void;
};

export default function ErrorPage({ error, reset }: ErrorPageProps) {
  useEffect(() => {
    console.error('[AppError]', error);
  }, [error]);

  return (
    <main className="flex flex-1 flex-col items-center justify-center gap-(--space-sm) p-(--space-lg) text-center">
      <TriangleAlert className="size-8 text-(--point-error)" />
      <h1 className="type-heading">일시적인 오류가 발생했어요</h1>
      <p className="type-body text-(--text-sub)">
        잠시 후 다시 시도해 주세요. 문제가 계속되면 메인 피드로 이동해 주세요.
      </p>
      <div className="flex items-center gap-(--space-xs)">
        <button
          type="button"
          onClick={reset}
          className="cursor-pointer rounded-(--radius-sm) border border-(--border-default) px-(--space-md) py-(--space-xs) text-(--text-default)"
        >
          다시 시도
        </button>
        <Link
          href={ROUTES.feed}
          className="rounded-(--radius-sm) bg-(--button-primary) px-(--space-md) py-(--space-xs) text-(--text-inverse)"
        >
          메인 피드로 나가기
        </Link>
      </div>
    </main>
  );
}

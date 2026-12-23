import { ArrowRight } from 'lucide-react';

import type { SearchResult } from './types';

type SearchResultItemProps = {
  result: SearchResult;
};

// TODO: lib/routes.ts가 생기면 <Link href={ROUTES.post(result.id)}>로 감싼다.
export function SearchResultItem({ result }: SearchResultItemProps) {
  return (
    <li className="flex h-13.5 items-center gap-(--space-xs) rounded-lg border border-(--border-default) bg-(--bg-sub) px-(--space-xs)">
      <span className="type-caption grid h-9 w-12 shrink-0 place-items-center rounded-lg border border-(--point-purple-dark) bg-(--bg-default)">
        IMG
      </span>
      <div className="min-w-0 flex-1">
        <p className="truncate text-(length:--fs-body-sub) leading-5.5 font-medium tracking-tight">
          {result.title}
        </p>
        <p className="type-caption truncate text-(--text-sub)">
          {result.authorName} · {result.workType} · {result.toolNames.join(', ')}
        </p>
      </div>
      <button
        type="button"
        aria-label={`${result.title} 보기`}
        className="grid size-8 shrink-0 cursor-pointer place-items-center rounded-(--radius-sm) bg-(--bg-sub)"
      >
        <ArrowRight className="size-3.5" aria-hidden />
      </button>
    </li>
  );
}

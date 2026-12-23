import Link from 'next/link';
import { RotateCw, SearchX } from 'lucide-react';

type SearchEmptyStateProps = {
  resetHref: string;
  allPostsHref: string;
};

export function SearchEmptyState({ resetHref, allPostsHref }: SearchEmptyStateProps) {
  return (
    <div className="flex flex-col items-center rounded-(--radius-md) border border-dashed border-(--point-purple) bg-(--bg-default) px-(--space-sm) py-(--space-md) text-center">
      <span className="grid size-12 place-items-center rounded-full border border-(--point-purple) bg-(--bg-sub)">
        <SearchX className="size-5.5" strokeWidth={2.25} aria-hidden />
      </span>
      <p className="mt-(--space-xs) text-(length:--fs-h3) leading-7 font-medium tracking-tight">
        일치하는 포트폴리오가 없어요
      </p>
      <p className="mt-1 text-(length:--fs-body-sub) leading-5.5 tracking-tight text-(--text-sub)">
        다른 키워드로 검색하거나 선택한 도구·분야 필터를 초기화해 보세요.
      </p>
      <div className="mt-(--space-sm) flex gap-(--space-xs) text-(length:--fs-body-sub) leading-5.5 font-medium tracking-tight">
        <Link
          href={resetHref}
          className="flex h-8 items-center gap-1.5 rounded-(--radius-sm) bg-(--button-primary) px-3.5 text-(--text-inverse)"
        >
          <RotateCw className="size-3.5" aria-hidden />
          필터 초기화
        </Link>
        <Link
          href={allPostsHref}
          className="flex h-8 items-center rounded-lg border border-(--border-default) bg-(--bg-default) px-4"
        >
          전체 목록 보기
        </Link>
      </div>
    </div>
  );
}

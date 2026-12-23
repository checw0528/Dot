import Link from 'next/link';

type PaginationProps = {
  currentPage: number;
  totalPages: number;
  getHref: (page: number) => string;
};

const VISIBLE_COUNT = 5;

export function Pagination({ currentPage, totalPages, getHref }: PaginationProps) {
  // 지금 페이지가 가운데에 오도록 최대 5개만 보여준다.
  const firstPage = Math.max(
    1,
    Math.min(currentPage - Math.floor(VISIBLE_COUNT / 2), totalPages - VISIBLE_COUNT + 1),
  );
  const pages = Array.from(
    { length: Math.min(VISIBLE_COUNT, totalPages) },
    (_, index) => firstPage + index,
  );

  return (
    <nav aria-label="페이지 이동" className="type-caption flex items-center justify-center">
      {currentPage > 1 && (
        <Link
          href={getHref(currentPage - 1)}
          className="mr-3.5 rounded-(--radius-sm) px-2.5 py-1.5 text-(--point-purple-dark)"
        >
          ‹ Previous
        </Link>
      )}
      {pages.map((page) => (
        <Link
          key={page}
          href={getHref(page)}
          aria-current={page === currentPage ? 'page' : undefined}
          className="grid size-8 place-items-center rounded-(--radius-sm) text-(--text-muted) aria-[current=page]:text-(--text-default)"
        >
          {page}
        </Link>
      ))}
      {currentPage < totalPages && (
        <Link
          href={getHref(currentPage + 1)}
          className="ml-3.5 rounded-(--radius-sm) px-2.5 py-1.5 text-(--point-purple-dark)"
        >
          Next ›
        </Link>
      )}
    </nav>
  );
}

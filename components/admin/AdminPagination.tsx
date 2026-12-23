import Link from 'next/link';

type AdminPaginationProps = {
  label: string;
  page: number;
  pageCount: number;
  getHref: (page: number) => string;
};

const VISIBLE_COUNT = 5;

export function AdminPagination({
  label,
  page: requestedPage,
  pageCount,
  getHref,
}: AdminPaginationProps) {
  if (pageCount <= 1) return null;

  const page = Math.min(requestedPage, pageCount);
  const first = Math.max(1, Math.min(page - 2, pageCount - VISIBLE_COUNT + 1));
  const pages = Array.from({ length: Math.min(VISIBLE_COUNT, pageCount) }, (_, i) => first + i);

  return (
    <nav
      aria-label={label}
      className="flex items-center justify-center text-(length:--fs-caption) leading-4.5 font-medium text-(--text-muted)"
    >
      {page > 1 && (
        <Link
          href={getHref(page - 1)}
          scroll={false}
          className="px-2.5 py-1.5 text-(--point-purple-dark)"
        >
          ‹ Previous
        </Link>
      )}
      {pages.map((number) => (
        <Link
          key={number}
          href={getHref(number)}
          scroll={false}
          aria-current={number === page ? 'page' : undefined}
          className="flex size-8 items-center justify-center aria-[current=page]:text-(--text-default)"
        >
          {number}
        </Link>
      ))}
      {page < pageCount && (
        <Link
          href={getHref(page + 1)}
          scroll={false}
          className="px-2.5 py-1.5 text-(--point-purple-dark)"
        >
          Next ›
        </Link>
      )}
    </nav>
  );
}

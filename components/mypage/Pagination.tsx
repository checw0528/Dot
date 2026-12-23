type PaginationProps = {
  label: string;
};

const PAGES = [1, 2, 3, 4];

// 퍼블리싱 단계: 첫 페이지가 선택된 모양만 보여준다
export function Pagination({ label }: PaginationProps) {
  return (
    <nav
      aria-label={label}
      className="pagination flex items-center justify-center text-(length:--fs-caption) leading-4.5 font-medium text-(--text-muted)"
    >
      <button type="button" className="cursor-pointer px-2.5 py-1.5 text-(--point-purple-dark)">
        ‹ Previous
      </button>
      {PAGES.map((page) => (
        <button
          key={page}
          type="button"
          aria-current={page === 1 ? 'page' : undefined}
          className="size-8 cursor-pointer aria-[current=page]:text-(--text-default)"
        >
          {page}
        </button>
      ))}
      <button type="button" className="cursor-pointer px-2.5 py-1.5 text-(--point-purple-dark)">
        Next ›
      </button>
    </nav>
  );
}

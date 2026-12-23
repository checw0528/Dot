type PaginationProps = {
  currentPage: number;
  totalPages: number;
};

// TODO: 페이지 이동을 연결하면 버튼을 ?page= 쿼리를 바꾸는 링크로 바꾼다.
export function Pagination({ currentPage, totalPages }: PaginationProps) {
  const pages = Array.from({ length: totalPages }, (_, index) => index + 1);

  return (
    <nav aria-label="페이지 이동" className="type-caption flex items-center justify-center">
      <button
        type="button"
        className="mr-3.5 cursor-pointer rounded-(--radius-sm) px-2.5 py-1.5 text-(--point-purple-dark)"
      >
        ‹ Previous
      </button>
      {pages.map((page) => (
        <button
          key={page}
          type="button"
          aria-current={page === currentPage ? 'page' : undefined}
          className="grid size-8 cursor-pointer place-items-center rounded-(--radius-sm) text-(--text-muted) aria-[current=page]:text-(--text-default)"
        >
          {page}
        </button>
      ))}
      <button
        type="button"
        className="ml-3.5 cursor-pointer rounded-(--radius-sm) px-2.5 py-1.5 text-(--point-purple-dark)"
      >
        Next ›
      </button>
    </nav>
  );
}

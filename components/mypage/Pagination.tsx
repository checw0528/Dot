import { AdminPagination } from '@/components/admin/AdminPagination';

type PaginationProps = {
  label: string;
  page: number;
  pageCount: number;
  getHref: (page: number) => string;
};

// 관리자 화면의 페이지 이동을 그대로 쓰고, 목록과의 간격만 맞춘다
export function Pagination(props: PaginationProps) {
  if (props.pageCount <= 1) return null;

  return (
    <div className="pagination">
      <AdminPagination {...props} />
    </div>
  );
}

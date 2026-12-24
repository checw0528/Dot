import { Children } from 'react';
import { clsx } from 'clsx';

import type { ReactNode } from 'react';

type AdminTableProps = {
  label: string;
  columns: { label: string; className?: string }[];
  isInset?: boolean; // 관리자 메인의 표처럼 양옆에 넓은 여백을 둔다
  emptyMessage?: string; // 줄이 하나도 없을 때 보여준다
  children: ReactNode;
};

export function AdminTable({
  label,
  columns,
  isInset = false,
  emptyMessage,
  children,
}: AdminTableProps) {
  const isEmpty = Children.count(children) === 0;

  return (
    <div className="overflow-x-auto border border-(--border-default)">
      <table
        className={clsx(
          'w-full min-w-225 text-left text-(length:--fs-caption) leading-4 font-medium text-(--text-sub) [&_td]:px-(--space-sm) [&_td]:py-3 [&_th]:px-(--space-sm) [&_th]:py-3',
          isInset &&
            'xl:[&_td:first-child]:pl-25 xl:[&_td:last-child]:pr-25 xl:[&_th:first-child]:pl-25 xl:[&_th:last-child]:pr-25',
        )}
      >
        <caption className="sr-only">{label}</caption>
        <thead className="bg-(--bg-sub) text-(--text-default)">
          <tr>
            {columns.map((column) => (
              <th key={column.label} scope="col" className={clsx('font-medium', column.className)}>
                {column.label}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="[&_tr]:border-t [&_tr]:border-(--border-default)">
          {children}
          {isEmpty && emptyMessage && (
            <tr>
              <td
                colSpan={columns.length}
                className="text-center text-(length:--fs-body-sub) leading-5.5"
              >
                {emptyMessage}
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}

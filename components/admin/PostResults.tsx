import { clsx } from 'clsx';

import { ROUTES } from '@/lib/routes';

import { AdminTable } from './AdminTable';
import { DeletePostButton } from './DeletePostButton';
import { PostVisibilityButton } from './PostVisibilityButton';
import { ResultLink } from './ResultLink';
import { ResultSection } from './ResultSection';

import type { AdminPost } from './types';

type PostResultsProps = {
  posts: AdminPost[];
  totalCount: number;
};

const COLUMNS = [
  { label: '게시글 제목 · 카테고리', className: 'w-5/12' },
  { label: '작성자', className: 'w-1/6' },
  { label: '작성일', className: 'w-1/6' },
  { label: '상태', className: 'w-1/12' },
  { label: '관리', className: 'w-1/6 text-right' },
];

export function PostResults({ posts, totalCount }: PostResultsProps) {
  return (
    <ResultSection title="게시글 검색 결과" count={totalCount}>
      <AdminTable label="게시글 검색 결과" columns={COLUMNS}>
        {posts.map((post) => (
          <tr key={post.id}>
            <td className="wrap-anywhere">
              <p className="text-(length:--fs-body-sub) leading-4.5 font-bold text-(--text-default)">
                <ResultLink href={ROUTES.post(post.id)}>{post.title}</ResultLink>
              </p>
              <p className="mt-1 font-normal">{post.category}</p>
            </td>
            <td className="text-(length:--fs-body-sub) font-bold text-(--text-default)">
              {post.authorName}
            </td>
            <td>{post.createdAt}</td>
            <td>
              <span
                className={clsx(
                  'inline-block rounded-lg px-(--space-xs) py-0.5 whitespace-nowrap',
                  post.status === '공개'
                    ? 'bg-(--bg-strong) text-(--text-inverse)'
                    : 'bg-(--bg-sub) text-(--text-muted)',
                )}
              >
                {post.status}
              </span>
            </td>
            <td>
              <div className="flex justify-end gap-1 whitespace-nowrap">
                <PostVisibilityButton post={post} />
                <DeletePostButton
                  post={post}
                  className="h-6.5 cursor-pointer rounded-lg bg-(--point-error-bg) px-2.5 text-(--point-error)"
                />
              </div>
            </td>
          </tr>
        ))}
      </AdminTable>
    </ResultSection>
  );
}

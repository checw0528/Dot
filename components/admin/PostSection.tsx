import Link from 'next/link';
import { clsx } from 'clsx';

import { ROUTES } from '@/lib/routes';

import { AdminLoadError } from './AdminLoadError';
import { AdminPagination } from './AdminPagination';
import { AdminSection } from './AdminSection';
import { AdminTable } from './AdminTable';
import { DeletePostButton } from './DeletePostButton';
import { PostVisibilityButton } from './PostVisibilityButton';
import { ADMIN_PAGE_SIZE } from './queries';
import { ResultLink } from './ResultLink';

import type { AdminPost, PagedList } from './types';

type PostSectionProps = {
  posts: PagedList<AdminPost> | null;
  page: number;
  getHref: (page: number) => string;
};

const COLUMNS = [
  { label: '제목' },
  { label: '작성자' },
  { label: '분류' },
  { label: '상태' },
  { label: '작성일' },
  { label: '관리', className: 'text-right' },
];

export function PostSection({ posts, page, getHref }: PostSectionProps) {
  return (
    <AdminSection
      id="posts"
      title="게시글 관리"
      description="비공개·임시저장·정지 회원 게시글을 포함한 모든 게시글을 조회·수정·삭제해요."
      summary={posts ? `전체 ${posts.totalCount}건` : ''}
    >
      {posts ? (
        <>
          <AdminTable label="게시글 목록" columns={COLUMNS} isInset>
            {posts.items.map((post) => (
              <tr key={post.id}>
                <td className="text-(length:--fs-body-sub) leading-5.5 font-normal text-(--text-default)">
                  <ResultLink href={ROUTES.post(post.id)}>{post.title}</ResultLink>
                </td>
                <td className="text-(length:--fs-body-sub) leading-5.5 font-normal">
                  {post.authorName}
                </td>
                <td>{post.category}</td>
                <td>
                  <span
                    className={clsx(
                      'inline-block rounded-(--radius-pill) border px-2.5 py-0.75 text-(length:--fs-body-sub) leading-5.5',
                      post.status === '공개'
                        ? 'border-(--border-default) text-(--text-default)'
                        : 'border-(--bg-sub) bg-(--bg-sub) text-(--text-muted)',
                    )}
                  >
                    {post.status}
                  </span>
                </td>
                <td>{post.createdAt}</td>
                <td>
                  <div className="flex items-center justify-end gap-3 whitespace-nowrap">
                    <PostVisibilityButton post={post} />
                    <Link href={ROUTES.postEdit(post.id)} className="text-(--text-link)">
                      수정
                    </Link>
                    <DeletePostButton post={post} className="cursor-pointer text-(--point-error)" />
                  </div>
                </td>
              </tr>
            ))}
          </AdminTable>
          <AdminPagination
            label="게시글 목록 페이지"
            page={page}
            pageCount={Math.ceil(posts.totalCount / ADMIN_PAGE_SIZE)}
            getHref={getHref}
          />
        </>
      ) : (
        <AdminLoadError label="게시글 목록" />
      )}
    </AdminSection>
  );
}

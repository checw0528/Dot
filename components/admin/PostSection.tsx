import Link from 'next/link';
import { clsx } from 'clsx';

import { ROUTES } from './admin-routes';
import { AdminSection } from './AdminSection';
import { AdminTable } from './AdminTable';

import type { AdminPost } from './types';

type PostSectionProps = {
  posts: AdminPost[];
};

const COLUMNS = [
  { label: '제목' },
  { label: '작성자' },
  { label: '분류' },
  { label: '상태' },
  { label: '작성일' },
  { label: '관리', className: 'text-right' },
];

export function PostSection({ posts }: PostSectionProps) {
  return (
    <AdminSection
      id="posts"
      title="게시글 관리"
      description="비공개·임시저장·정지 회원 게시글을 포함한 모든 게시글을 조회·수정·삭제해요."
      summary={`전체 ${posts.length}건`}
    >
      <AdminTable label="게시글 목록" columns={COLUMNS} isInset>
        {posts.map((post) => (
          <tr key={post.id}>
            <td className="text-(length:--fs-body-sub) leading-5.5 font-normal text-(--text-default)">
              {post.title}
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
              <div className="flex justify-end gap-3 whitespace-nowrap">
                <Link href={ROUTES.postEdit(post.id)} className="text-(--text-link)">
                  수정
                </Link>
                <button type="button" className="cursor-pointer text-(--point-error)">
                  삭제
                </button>
              </div>
            </td>
          </tr>
        ))}
      </AdminTable>
    </AdminSection>
  );
}

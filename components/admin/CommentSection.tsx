import { clsx } from 'clsx';

import { ROUTES } from '@/lib/routes';

import { AdminLoadError } from './AdminLoadError';
import { AdminPagination } from './AdminPagination';
import { AdminSection } from './AdminSection';
import { AdminTable } from './AdminTable';
import { DeleteCommentButton } from './DeleteCommentButton';
import { EditCommentButton } from './EditCommentButton';
import { ADMIN_PAGE_SIZE } from './queries';
import { ResultLink } from './ResultLink';

import type { AdminComment, PagedList } from './types';

type CommentSectionProps = {
  comments: PagedList<AdminComment> | null;
  selectedId?: number | null; // 검색 결과에서 골라 온 댓글
  page: number;
  getHref: (page: number) => string;
};

const COLUMNS = [
  { label: '댓글 내용', className: 'w-5/12' },
  { label: '구분', className: 'w-1/12' },
  { label: '작성자', className: 'w-1/8' },
  { label: '원글', className: 'w-1/6' },
  { label: '작성일', className: 'w-1/12' },
  { label: '관리', className: 'w-1/8 text-right' },
];

export function CommentSection({ comments, selectedId, page, getHref }: CommentSectionProps) {
  return (
    <AdminSection
      id="comments"
      title="댓글 관리"
      description="모든 댓글과 답글(탈퇴한 사용자의 댓글 포함)을 조회하고 수정·삭제해요."
      summary={comments ? `전체 ${comments.totalCount}건` : ''}
    >
      {comments ? (
        <>
          <AdminTable
            label="댓글 목록"
            columns={COLUMNS}
            isInset
            emptyMessage="아직 댓글이 없어요."
          >
            {comments.items.map((comment) => (
              <tr
                key={comment.id}
                id={`comment-${comment.id}`}
                aria-current={comment.id === selectedId || undefined}
                className="aria-[current=true]:bg-(--bg-sub)"
              >
                <td className="text-(length:--fs-body-sub) leading-5.5 font-normal wrap-anywhere text-(--text-default)">
                  {comment.content}
                  {comment.isEdited && ' (수정됨)'}
                </td>
                <td>
                  <span
                    className={clsx(
                      'inline-block rounded-(--radius-pill) px-2.5 py-1 whitespace-nowrap text-(--text-default)',
                      comment.kind === '답글' ? 'bg-(--border-default)' : 'bg-(--bg-sub)',
                    )}
                  >
                    {comment.kind}
                  </span>
                </td>
                <td className="text-(length:--fs-body-sub) font-normal">{comment.authorName}</td>
                <td className="wrap-anywhere">
                  {comment.postId ? (
                    <ResultLink href={ROUTES.post(comment.postId)}>{comment.postTitle}</ResultLink>
                  ) : (
                    comment.postTitle
                  )}
                </td>
                <td>{comment.createdAt}</td>
                <td>
                  <div className="flex justify-end gap-3 whitespace-nowrap">
                    <EditCommentButton
                      comment={comment}
                      className="cursor-pointer text-(--text-link)"
                    />
                    <DeleteCommentButton
                      comment={comment}
                      className="cursor-pointer text-(--point-error)"
                    />
                  </div>
                </td>
              </tr>
            ))}
          </AdminTable>
          <AdminPagination
            label="댓글 목록 페이지"
            page={page}
            pageCount={Math.ceil(comments.totalCount / ADMIN_PAGE_SIZE)}
            getHref={getHref}
          />
        </>
      ) : (
        <AdminLoadError label="댓글 목록" />
      )}
    </AdminSection>
  );
}

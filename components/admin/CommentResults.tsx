import { AdminTable } from './AdminTable';
import { DeleteCommentButton } from './DeleteCommentButton';
import { ResultLink } from './ResultLink';
import { ResultSection } from './ResultSection';
import { getCommentHref } from './search-params';

import type { AdminComment } from './types';

type CommentResultsProps = {
  comments: AdminComment[];
  totalCount: number;
};

const COLUMNS = [
  { label: '댓글 내용', className: 'w-5/12' },
  { label: '대상 게시글', className: 'w-1/4' },
  { label: '작성자 · 일시', className: 'w-1/4' },
  { label: '삭제', className: 'w-1/12 text-right' },
];

export function CommentResults({ comments, totalCount }: CommentResultsProps) {
  return (
    <ResultSection title="댓글 검색 결과" count={totalCount}>
      <AdminTable label="댓글 검색 결과" columns={COLUMNS}>
        {comments.map((comment) => (
          <tr key={comment.id} className="font-normal">
            <td className="text-(length:--fs-body-sub) leading-5.5 wrap-anywhere text-(--text-default)">
              <ResultLink href={getCommentHref(comment.id)}>{comment.content}</ResultLink>
            </td>
            <td className="wrap-anywhere text-(--text-default)">{comment.postTitle}</td>
            <td>
              <mark className="rounded-(--radius-sm) bg-(--border-default) px-1 py-0.5 text-(--text-default)">
                {comment.authorName}
              </mark>{' '}
              · {comment.createdAt}
            </td>
            <td className="text-right">
              <DeleteCommentButton
                comment={comment}
                className="h-6 cursor-pointer rounded-lg bg-(--point-error-bg) px-2.5 font-medium text-(--point-error)"
              />
            </td>
          </tr>
        ))}
      </AdminTable>
    </ResultSection>
  );
}

import { clsx } from 'clsx';

import { AdminSection } from './AdminSection';
import { AdminTable } from './AdminTable';

import type { AdminComment } from './types';

type CommentSectionProps = {
  comments: AdminComment[];
};

const COLUMNS = [
  { label: '댓글 내용' },
  { label: '구분' },
  { label: '작성자' },
  { label: '원글' },
  { label: '작성일' },
  { label: '관리', className: 'text-right' },
];

export function CommentSection({ comments }: CommentSectionProps) {
  return (
    <AdminSection
      id="comments"
      title="댓글 관리"
      description="모든 댓글과 답글(탈퇴한 사용자의 댓글 포함)을 조회하고 수정·삭제해요."
      summary={`전체 ${comments.length}건`}
    >
      <AdminTable label="댓글 목록" columns={COLUMNS} isInset>
        {comments.map((comment) => (
          <tr key={comment.id}>
            <td className="text-(length:--fs-body-sub) leading-5.5 font-normal text-(--text-default)">
              {comment.content}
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
            <td>{comment.postTitle}</td>
            <td>{comment.createdAt}</td>
            <td>
              <div className="flex justify-end gap-3 whitespace-nowrap">
                <button type="button" className="cursor-pointer text-(--text-link)">
                  수정
                </button>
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

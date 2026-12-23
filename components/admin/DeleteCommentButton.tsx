import { ConfirmActionButton } from './ConfirmActionButton';
import { deleteComment } from './content-actions';

import type { AdminComment } from './types';

type DeleteCommentButtonProps = {
  comment: AdminComment;
  className: string;
};

export function DeleteCommentButton({ comment, className }: DeleteCommentButtonProps) {
  return (
    <ConfirmActionButton
      text={{
        title: `${comment.kind}을 삭제할까요?`,
        body: `${comment.authorName} 님의 ${comment.kind}이 삭제되고 되돌릴 수 없어요.`,
        confirmLabel: '삭제',
      }}
      doneMessage={`${comment.kind}을 삭제했어요.`}
      isDanger
      action={deleteComment.bind(null, comment.id)}
      className={className}
    >
      삭제
    </ConfirmActionButton>
  );
}

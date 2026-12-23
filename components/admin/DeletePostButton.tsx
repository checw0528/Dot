import { ConfirmActionButton } from './ConfirmActionButton';
import { deletePost } from './content-actions';

import type { AdminPost } from './types';

type DeletePostButtonProps = {
  post: AdminPost;
  className: string;
};

export function DeletePostButton({ post, className }: DeletePostButtonProps) {
  return (
    <ConfirmActionButton
      text={{
        title: '게시글을 삭제할까요?',
        body: `"${post.title}" 글과 댓글, 이미지가 모두 삭제되고 되돌릴 수 없어요.`,
        confirmLabel: '삭제',
      }}
      doneMessage="게시글을 삭제했어요."
      isDanger
      action={deletePost.bind(null, post.id)}
      className={className}
    >
      삭제
    </ConfirmActionButton>
  );
}

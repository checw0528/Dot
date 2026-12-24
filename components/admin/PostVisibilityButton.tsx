import { clsx } from 'clsx';

import { ConfirmActionButton } from './ConfirmActionButton';
import { changePostVisibility } from './content-actions';

import type { AdminPost } from './types';

type PostVisibilityButtonProps = {
  post: AdminPost;
};

// 게시된 글만 공개와 비공개를 바꿀 수 있다. 임시저장 글에는 보여주지 않는다
export function PostVisibilityButton({ post }: PostVisibilityButtonProps) {
  if (post.status === '임시저장') return null;

  const isPublic = post.status === '공개';
  return (
    <ConfirmActionButton
      text={{
        title: isPublic ? '비공개로 바꿀까요?' : '공개로 바꿀까요?',
        body: isPublic
          ? `"${post.title}" 글을 작성자와 관리자만 볼 수 있게 돼요.`
          : `"${post.title}" 글을 누구나 볼 수 있게 돼요.`,
        confirmLabel: isPublic ? '비공개로 전환' : '공개 전환',
      }}
      doneMessage={isPublic ? '비공개로 바꿨어요.' : '공개로 바꿨어요.'}
      action={changePostVisibility.bind(null, post.id, isPublic ? 'private' : 'public')}
      className={clsx(
        'h-6.5 cursor-pointer rounded-lg border px-2.5',
        isPublic
          ? 'border-(--text-sub) text-(--text-default)'
          : 'border-(--bg-strong) bg-(--bg-strong) text-(--text-inverse)',
      )}
    >
      {isPublic ? '비공개로 전환' : '공개 전환'}
    </ConfirmActionButton>
  );
}

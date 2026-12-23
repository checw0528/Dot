import { TriangleAlert, X } from 'lucide-react';

import { FieldError } from '@/components/auth/FieldError';
import { Modal } from '@/components/mypage/Modal';

import type { DeleteTarget } from './types';

type DeleteBlockedModalProps = {
  target: DeleteTarget;
  isPending: boolean;
  errorMessage?: string;
  onHide?: () => void; // 도구일 때 삭제 대신 노출을 중지한다
  onClose: () => void;
};

const MESSAGES: Record<DeleteTarget, { title: string; body: string }> = {
  category: {
    title: '삭제할 수 없는 카테고리예요',
    body: '해당 카테고리를 사용하는 게시글이 있어요.\n게시글에서 이 카테고리를 모두 바꾼 뒤에 삭제할 수 있어요.',
  },
  workType: {
    title: '삭제할 수 없는 작업 유형이에요',
    body: '해당 작업 유형을 사용하는 게시글이 있어요.\n게시글에서 이 작업 유형을 모두 바꾼 뒤에 삭제할 수 있어요.',
  },
  tool: {
    title: '삭제할 수 없는 도구예요',
    body: '해당 도구를 사용하는 게시글이 있어요.\n대신 노출을 중지하면 글쓰기 화면과 사용 도구 필터에서는 빠지고,\n이미 작성된 게시글에는 그대로 표시돼요.',
  },
};

export function DeleteBlockedModal({
  target,
  isPending,
  errorMessage,
  onHide,
  onClose,
}: DeleteBlockedModalProps) {
  const { title, body } = MESSAGES[target];

  return (
    <Modal label={title} onClose={onClose} isLocked={isPending} className="max-w-125 rounded-2xl">
      <div className="flex min-h-66 flex-col gap-(--space-sm) px-(--space-md) py-(--space-md) sm:px-9">
        <header className="flex h-10 items-center justify-between">
          <h2 className="flex items-center gap-(--space-md) text-(length:--fs-h4) leading-6.5 font-bold">
            <TriangleAlert className="size-5.5 text-(--point-error)" />
            {title}
          </h2>
          <button type="button" aria-label="닫기" onClick={onClose} className="cursor-pointer">
            <X className="size-5" />
          </button>
        </header>
        <p className="flex min-h-32 items-center justify-center rounded-(--radius-md) border border-(--button-primary) bg-(--bg-sub) p-(--space-sm) text-center text-(length:--fs-body-sub) leading-5.5 whitespace-pre-line">
          {body}
        </p>
        <FieldError id="hide-tool-error" message={errorMessage} />
        {onHide && (
          <button
            type="button"
            onClick={onHide}
            disabled={isPending}
            className="h-10 cursor-pointer self-end rounded-lg bg-(--bg-strong) px-5 text-(length:--fs-body-sub) leading-4.5 font-bold text-(--text-inverse) disabled:cursor-default disabled:opacity-60"
          >
            {isPending ? '처리하는 중이에요' : '노출 중지하기'}
          </button>
        )}
      </div>
    </Modal>
  );
}

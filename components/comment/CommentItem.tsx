'use client';

import { useState, useTransition } from 'react';
import { MessageSquare } from 'lucide-react';

import { ConfirmDialog } from '@/components/common/ConfirmDialog';
import { formatRelative } from '@/lib/date';
import { cn } from '@/lib/utils';

import { deleteComment, updateComment } from './actions';
import { getCommentError, MAX_COMMENT_LENGTH } from './schemas';

import type { ActionResult } from '@/components/post/types';
import type { CommentData } from './queries';

type CommentItemProps = {
  comment: CommentData;
  onReply?: (comment: CommentData) => void; // 답글에는 답글을 달 수 없어 넘기지 않습니다.
};

export function CommentItem({ comment, onReply }: CommentItemProps) {
  const [draft, setDraft] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [isDeleting, setIsDeleting] = useState(false);
  const [isPending, startTransition] = useTransition();
  const isReply = comment.parentId !== null;

  const run = (action: () => Promise<ActionResult>, onSuccess: () => void) =>
    startTransition(async () => {
      try {
        const result = await action();
        if (result.ok) onSuccess();
        else setError(result.message);
      } catch {
        setError('처리하지 못했어요. 네트워크를 확인하고 다시 시도해 주세요.');
      }
    });

  const handleSave = () => {
    if (draft === null) return;
    const contentError = getCommentError(draft);
    setError(contentError);
    if (!contentError)
      run(
        () => updateComment(comment.id, draft),
        () => setDraft(null),
      );
  };

  if (comment.isDeleted) {
    return (
      <li className={cn('cd-deleted', isReply && 'cd-reply')}>
        <MessageSquare />
        삭제된 댓글입니다
      </li>
    );
  }

  return (
    <li className={cn('cd-item', comment.isMine && 'cd-mine', isReply && 'cd-reply')}>
      <span
        className={cn('cd-avatar', comment.isMine ? 'cd-purple' : isReply ? 'cd-dark' : 'cd-light')}
      >
        {comment.authorName[0]}
      </span>
      <div className="cd-content">
        {draft === null ? (
          <p>
            <b>
              {comment.authorName}
              {comment.isMine && ' (나)'}
            </b>{' '}
            {comment.content}
          </p>
        ) : (
          <textarea
            autoFocus
            aria-label="댓글 수정"
            className="cd-edit"
            value={draft}
            onChange={(event) => {
              setDraft(event.target.value);
              setError(null);
            }}
          />
        )}
        {error && !isDeleting && (
          <p role="alert" className="input-error-message">
            {error}
          </p>
        )}
        <div className="cd-actions">
          {draft === null ? (
            <>
              <span>
                {formatRelative(comment.createdAt)}
                {comment.isEdited && ' · 수정됨'}
              </span>
              {onReply && (
                <button type="button" onClick={() => onReply(comment)}>
                  답글
                </button>
              )}
              {comment.canManage && (
                <>
                  <button type="button" onClick={() => setDraft(comment.content)}>
                    수정
                  </button>
                  <button
                    type="button"
                    className="cd-delete"
                    onClick={() => {
                      setError(null);
                      setIsDeleting(true);
                    }}
                  >
                    삭제
                  </button>
                </>
              )}
            </>
          ) : (
            <>
              <span>
                {draft.length} / {MAX_COMMENT_LENGTH}자
              </span>
              <button
                type="button"
                disabled={isPending}
                onClick={() => {
                  setDraft(null);
                  setError(null);
                }}
              >
                취소
              </button>
              <button type="button" disabled={isPending} onClick={handleSave}>
                {isPending ? '저장 중' : '저장'}
              </button>
            </>
          )}
        </div>
      </div>
      {isDeleting && (
        <ConfirmDialog
          title="댓글을 삭제할까요?"
          description={error ?? '삭제한 댓글은 되돌릴 수 없어요.'}
          confirmLabel="삭제하기"
          isPending={isPending}
          onConfirm={() =>
            run(
              () => deleteComment(comment.id),
              () => setIsDeleting(false),
            )
          }
          onClose={() => setIsDeleting(false)}
        />
      )}
    </li>
  );
}

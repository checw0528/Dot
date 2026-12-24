'use client';

import { useState, useTransition } from 'react';

import { FieldError } from '@/components/auth/FieldError';
import { runAction } from '@/components/auth/run-action';
import { getCommentError } from '@/components/comment/schemas';
import { Modal } from '@/components/mypage/Modal';

import { useAdminToast } from './AdminToastProvider';
import { updateComment } from './content-actions';

import type { SubmitEvent } from 'react';
import type { AdminComment } from './types';

type EditCommentButtonProps = {
  comment: AdminComment;
  className: string;
};

export function EditCommentButton({ comment, className }: EditCommentButtonProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');
  const [isPending, startTransition] = useTransition();
  const showToast = useAdminToast();
  const title = `${comment.kind} 수정`;

  const handleSubmit = (event: SubmitEvent<HTMLFormElement>) => {
    event.preventDefault();
    const content = String(new FormData(event.currentTarget).get('content') ?? '');
    const contentError = getCommentError(content);
    setErrorMessage(contentError ?? '');
    if (contentError) return;

    startTransition(async () => {
      const result = await runAction(() => updateComment(comment.id, content));
      if (result.ok) {
        setIsOpen(false);
        showToast(`${comment.kind}을 수정했어요.`);
      } else {
        setErrorMessage(result.message);
      }
    });
  };

  return (
    <>
      <button type="button" onClick={() => setIsOpen(true)} className={className}>
        수정
      </button>
      {isOpen && (
        <Modal
          label={title}
          onClose={() => setIsOpen(false)}
          isLocked={isPending}
          className="max-w-128 rounded-2xl"
        >
          <form
            onSubmit={handleSubmit}
            className="flex flex-col gap-(--space-sm) p-(--space-md) text-left text-(length:--fs-body-sub) leading-5.5 font-normal whitespace-normal"
          >
            <h2 className="text-(length:--fs-h4) leading-6.5 font-bold">{title}</h2>
            <textarea
              name="content"
              aria-label={title}
              defaultValue={comment.content}
              onChange={() => setErrorMessage('')}
              className="h-30 resize-none rounded-lg border border-(--border-default) px-3 py-2.5 outline-none focus:border-(--point-purple)"
            />
            <FieldError id="edit-comment-error" message={errorMessage} />
            <footer className="flex justify-end gap-(--space-xs) font-bold">
              <button
                type="button"
                onClick={() => setIsOpen(false)}
                disabled={isPending}
                className="h-10 cursor-pointer rounded-lg border border-(--border-default) px-(--space-sm)"
              >
                취소
              </button>
              <button
                type="submit"
                disabled={isPending}
                className="h-10 cursor-pointer rounded-lg bg-(--bg-strong) px-5 text-(--text-inverse) disabled:cursor-default disabled:opacity-60"
              >
                {isPending ? '저장하는 중이에요' : '저장'}
              </button>
            </footer>
          </form>
        </Modal>
      )}
    </>
  );
}

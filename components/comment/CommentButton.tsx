'use client';

import { useLayoutEffect, useRef, useState } from 'react';
import { MessageSquare } from 'lucide-react';

import { CommentDialog, type CommentPost } from './CommentDialog';

import type { CommentThread } from './queries';

type CommentButtonProps = { post: CommentPost; comments: CommentThread[]; isLoggedIn: boolean };

export function CommentButton({ post, comments, isLoggedIn }: CommentButtonProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [isOpen, setIsOpen] = useState(false);

  useLayoutEffect(() => {
    const dialog = dialogRef.current;
    return () => dialog?.close();
  }, []);

  const handleOpen = () => {
    setIsOpen(true);
    dialogRef.current?.showModal();
  };

  return (
    <>
      <button
        type="button"
        aria-label={`댓글 ${post.commentCount}개 열기`}
        className="flex cursor-pointer items-center gap-1"
        onClick={handleOpen}
      >
        <MessageSquare className="size-4" />
        {post.commentCount.toLocaleString('ko-KR')}
      </button>
      <dialog
        ref={dialogRef}
        aria-label="댓글"
        className="m-auto w-full max-w-252 bg-transparent backdrop:bg-black/40"
        // 안에 있는 확인 창의 닫기 이벤트와 구분합니다.
        onClose={(event) => {
          if (event.target === event.currentTarget) setIsOpen(false);
        }}
      >
        {isOpen && (
          <CommentDialog
            post={post}
            comments={comments}
            isLoggedIn={isLoggedIn}
            onClose={() => dialogRef.current?.close()}
          />
        )}
      </dialog>
    </>
  );
}

'use client';

import { useRef } from 'react';
import { MessageSquare } from 'lucide-react';

import { CommentDialog } from './CommentDialog';

export function CommentButton() {
  const dialogRef = useRef<HTMLDialogElement>(null);

  const handleOpen = () => dialogRef.current?.showModal();
  const handleClose = () => dialogRef.current?.close();

  return (
    <>
      <button type="button" aria-label="댓글 열기" className="flex cursor-pointer items-center gap-1" onClick={handleOpen}>
        <MessageSquare className="size-4" />
        1.1k
      </button>
      <dialog ref={dialogRef} aria-label="댓글" className="m-auto w-full max-w-252 bg-transparent backdrop:bg-black/40">
        <CommentDialog onClose={handleClose} />
      </dialog>
    </>
  );
}

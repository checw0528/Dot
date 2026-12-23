import Link from 'next/link';

import { ROUTES } from '@/lib/routes';

import type { MyComment } from './types';

type MyCommentItemProps = {
  comment: MyComment;
};

const ITEM_CLASS = 'flex flex-col gap-3.5 border-t border-(--border-default) px-(--space-sm) py-5';

export function MyCommentItem({ comment }: MyCommentItemProps) {
  const content = (
    <>
      <p className="text-(length:--fs-body-sub) leading-5.5 wrap-anywhere whitespace-pre-wrap">
        {comment.content}
      </p>
      <p className="flex justify-between gap-(--space-xs) text-(length:--fs-caption) leading-4 font-medium">
        <span className="min-w-0 truncate text-(--text-muted)">{comment.postTitle}</span>
        <span className="shrink-0">{comment.createdAt}</span>
      </p>
    </>
  );

  if (comment.postId === null) return <div className={ITEM_CLASS}>{content}</div>;

  return (
    <Link href={ROUTES.post(comment.postId)} className={`${ITEM_CLASS} hover:bg-(--bg-sub)`}>
      {content}
    </Link>
  );
}

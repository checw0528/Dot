import { Pagination } from './Pagination';

import type { MyComment } from './types';

type MyCommentsProps = {
  comments: MyComment[];
};

export function MyComments({ comments }: MyCommentsProps) {
  return (
    <section className="px-(--space-md) pt-6.25">
      <h2 className="text-(length:--fs-h3) leading-7 font-medium">댓글 목록</h2>
      <ul className="mt-(--space-sm) flex flex-col gap-(--space-xs)">
        {comments.map((comment) => (
          <li
            key={comment.id}
            className="flex flex-col gap-3.5 border-t border-(--border-default) px-(--space-sm) py-5"
          >
            <p className="text-(length:--fs-body-sub) leading-5.5">{comment.content}</p>
            <p className="flex justify-between text-(length:--fs-caption) leading-4 font-medium">
              <span className="text-(--text-muted)">{comment.postTitle}</span>
              <span>{comment.createdAt}</span>
            </p>
          </li>
        ))}
      </ul>
      <Pagination label="댓글 목록 페이지" />
    </section>
  );
}

import { Pagination } from './Pagination';

import type { MyComment, PagedItems } from './types';

type MyCommentsProps = {
  comments: PagedItems<MyComment>;
  getHref: (page: number) => string;
};

export function MyComments({ comments, getHref }: MyCommentsProps) {
  const { items, page, pageCount } = comments;

  return (
    <section className="px-(--space-md) pt-6.25">
      <h2 className="text-(length:--fs-h3) leading-7 font-medium">댓글 목록</h2>
      {items.length === 0 && (
        <p className="mt-(--space-sm) border-t border-(--border-default) px-(--space-sm) py-5 text-(length:--fs-body-sub) leading-5.5 text-(--text-muted)">
          아직 작성한 댓글이 없어요
        </p>
      )}
      <ul className="mt-(--space-sm) flex flex-col gap-(--space-xs)">
        {items.map((comment) => (
          <li
            key={comment.id}
            className="flex flex-col gap-3.5 border-t border-(--border-default) px-(--space-sm) py-5"
          >
            <p className="text-(length:--fs-body-sub) leading-5.5 wrap-anywhere whitespace-pre-wrap">
              {comment.content}
            </p>
            <p className="flex justify-between gap-(--space-xs) text-(length:--fs-caption) leading-4 font-medium">
              <span className="min-w-0 truncate text-(--text-muted)">{comment.postTitle}</span>
              <span className="shrink-0">{comment.createdAt}</span>
            </p>
          </li>
        ))}
      </ul>
      <Pagination label="댓글 목록 페이지" page={page} pageCount={pageCount} getHref={getHref} />
    </section>
  );
}

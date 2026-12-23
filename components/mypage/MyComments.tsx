import { clsx } from 'clsx';

import { MyCommentItem } from './MyCommentItem';
import { Pagination } from './Pagination';

import type { MyComment, PagedItems } from './types';

type MyCommentsProps = {
  comments: PagedItems<MyComment>;
  getHref: (page: number) => string;
  isTab?: boolean; // 활동 내역 탭에서는 탭 이름과 겹치는 제목을 숨긴다
};

export function MyComments({ comments, getHref, isTab = false }: MyCommentsProps) {
  const { items, page, pageCount } = comments;

  return (
    <section className={isTab ? undefined : 'px-(--space-md) pt-6.25'}>
      <h2 className={isTab ? 'sr-only' : 'text-(length:--fs-h3) leading-7 font-medium'}>
        댓글 목록
      </h2>
      {items.length === 0 && (
        <p className="mt-(--space-sm) border-t border-(--border-default) px-(--space-sm) py-5 text-(length:--fs-body-sub) leading-5.5 text-(--text-muted)">
          아직 작성한 댓글이 없어요
        </p>
      )}
      <ul
        className={clsx(
          'flex flex-col gap-(--space-xs)',
          isTab ? '[&>li:first-child>*]:border-t-0' : 'mt-(--space-sm)',
        )}
      >
        {items.map((comment) => (
          <li key={comment.id}>
            <MyCommentItem comment={comment} />
          </li>
        ))}
      </ul>
      <Pagination label="댓글 목록 페이지" page={page} pageCount={pageCount} getHref={getHref} />
    </section>
  );
}

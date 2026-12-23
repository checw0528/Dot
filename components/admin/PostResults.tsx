import { clsx } from 'clsx';

import { AdminTable } from './AdminTable';
import { ConfirmActionButton } from './ConfirmActionButton';
import { changePostVisibility } from './content-actions';
import { DeletePostButton } from './DeletePostButton';
import { ResultSection } from './ResultSection';

import type { AdminPost } from './types';

type PostResultsProps = {
  posts: AdminPost[];
  totalCount: number;
};

const COLUMNS = [
  { label: '게시글 제목 · 카테고리', className: 'w-5/12' },
  { label: '작성자', className: 'w-1/6' },
  { label: '작성일', className: 'w-1/6' },
  { label: '상태', className: 'w-1/12' },
  { label: '관리', className: 'w-1/6 text-right' },
];

export function PostResults({ posts, totalCount }: PostResultsProps) {
  return (
    <ResultSection title="게시글 검색 결과" count={totalCount}>
      <AdminTable label="게시글 검색 결과" columns={COLUMNS}>
        {posts.map((post) => {
          const isPublic = post.status === '공개';
          return (
            <tr key={post.id}>
              <td>
                <p className="text-(length:--fs-body-sub) leading-4.5 font-bold text-(--text-default)">
                  {post.title}
                </p>
                <p className="mt-1 font-normal">{post.category}</p>
              </td>
              <td className="text-(length:--fs-body-sub) font-bold text-(--text-default)">
                {post.authorName}
              </td>
              <td>{post.createdAt}</td>
              <td>
                <span
                  className={clsx(
                    'inline-block rounded-lg px-(--space-xs) py-0.5 whitespace-nowrap',
                    isPublic
                      ? 'bg-(--bg-strong) text-(--text-inverse)'
                      : 'bg-(--bg-sub) text-(--text-muted)',
                  )}
                >
                  {post.status}
                </span>
              </td>
              <td>
                <div className="flex justify-end gap-1 whitespace-nowrap">
                  {post.status !== '임시저장' && (
                    <ConfirmActionButton
                      text={{
                        title: isPublic ? '비공개로 바꿀까요?' : '공개로 바꿀까요?',
                        body: isPublic
                          ? `"${post.title}" 글을 작성자와 관리자만 볼 수 있게 돼요.`
                          : `"${post.title}" 글을 누구나 볼 수 있게 돼요.`,
                        confirmLabel: isPublic ? '비공개로 전환' : '공개 전환',
                      }}
                      doneMessage={isPublic ? '비공개로 바꿨어요.' : '공개로 바꿨어요.'}
                      action={changePostVisibility.bind(
                        null,
                        post.id,
                        isPublic ? 'private' : 'public',
                      )}
                      className={clsx(
                        'h-6.5 cursor-pointer rounded-lg border px-2.5',
                        isPublic
                          ? 'border-(--text-sub) text-(--text-default)'
                          : 'border-(--bg-strong) bg-(--bg-strong) text-(--text-inverse)',
                      )}
                    >
                      {isPublic ? '비공개로 전환' : '공개 전환'}
                    </ConfirmActionButton>
                  )}
                  <DeletePostButton
                    post={post}
                    className="h-6.5 cursor-pointer rounded-lg bg-(--point-error-bg) px-2.5 text-(--point-error)"
                  />
                </div>
              </td>
            </tr>
          );
        })}
      </AdminTable>
    </ResultSection>
  );
}

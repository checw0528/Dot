'use client';

import { useState } from 'react';
import { ArrowLeft, ArrowRight } from 'lucide-react';

import { useAdminToast } from './AdminToastProvider';
import { deleteUserComparison } from './comparison-actions';
import { ComparisonStats } from './ComparisonStats';
import { ConfirmActionButton } from './ConfirmActionButton';
import { UserComparisonEditor } from './UserComparisonEditor';
import { useReturnFocus } from './useReturnFocus';

import type { GrowthComparison } from './types';

type BeforeAfterSectionProps = {
  userId: string;
  comparisons: GrowthComparison[];
  today: string;
};

type EditorState = { editing: GrowthComparison | null }; // editing이 null이면 새로 등록한다

const ARROW_CLASS =
  'flex size-8 cursor-pointer items-center justify-center rounded-(--radius-sm) border border-(--border-default) disabled:cursor-default disabled:opacity-40';
const BUTTON_CLASS =
  'flex h-8 cursor-pointer items-center rounded-(--radius-sm) border px-3 font-medium whitespace-nowrap';

export function BeforeAfterSection({ userId, comparisons, today }: BeforeAfterSectionProps) {
  const [selectedId, setSelectedId] = useState<number | null>(null);
  const [editor, setEditor] = useState<EditorState | null>(null);
  const sectionRef = useReturnFocus<HTMLElement>(editor !== null);
  const showToast = useAdminToast();

  // 고른 비교가 지워졌으면 첫 비교를 보여준다
  const index = Math.max(
    0,
    comparisons.findIndex(({ id }) => id === selectedId),
  );
  const comparison = comparisons.at(index);
  const isEditing = editor !== null && editor.editing !== null; // 수정 중에는 보고 있는 비교를 바꾸거나 지울 수 없다

  const handleSaved = (comparisonId: number) => {
    showToast(editor?.editing ? '비교를 수정했어요.' : '새 비교를 등록했어요.');
    setSelectedId(comparisonId);
    setEditor(null);
  };

  return (
    <section
      ref={sectionRef}
      tabIndex={-1}
      id="registered-comparison" // 입력 칸의 '기존 비교 선택' 버튼이 이 자리로 이동한다
      className="flex flex-col gap-(--space-xs) text-(length:--fs-body-sub) leading-5.5 outline-none"
    >
      <header className="flex flex-wrap items-center justify-between gap-(--space-xs)">
        <div className="flex flex-wrap items-center gap-(--space-xs)">
          <h2 className="text-(length:--fs-h3) leading-7 font-medium">Before & After 비교</h2>
          {comparison && (
            <p className="rounded-sm border border-(--border-default) bg-(--bg-sub) px-(--space-xs) py-0.5 text-(--text-sub)">
              기간: {comparison.name} ({comparison.period})
            </p>
          )}
        </div>
        <div className="flex flex-wrap items-center gap-(--space-xs)">
          {comparison && (
            <>
              <button
                type="button"
                aria-label="이전 비교"
                disabled={isEditing || index === 0}
                onClick={() => setSelectedId(comparisons[index - 1].id)}
                className={ARROW_CLASS}
              >
                <ArrowLeft className="size-3.5" />
              </button>
              <button
                type="button"
                aria-label="다음 비교"
                disabled={isEditing || index === comparisons.length - 1}
                onClick={() => setSelectedId(comparisons[index + 1].id)}
                className={ARROW_CLASS}
              >
                <ArrowRight className="size-3.5" />
              </button>
              <p className="flex h-8 items-center rounded-(--radius-sm) border border-(--border-default) px-3 text-(length:--fs-caption) font-medium whitespace-nowrap">
                {comparison.name} ({index + 1}/{comparisons.length})
              </p>
            </>
          )}
          {comparison && !editor && (
            <button
              type="button"
              onClick={() => setEditor({ editing: comparison })}
              className={`${BUTTON_CLASS} border-(--border-default)`}
            >
              수정
            </button>
          )}
          {/* 3개가 다 차서 등록할 수 없을 때 바로 지울 수 있게 새로 등록하는 중에도 보여준다 */}
          {comparison && !isEditing && (
            <ConfirmActionButton
              text={{
                title: `'${comparison.name}' 비교를 삭제할까요?`,
                body: '삭제한 비교는 되돌릴 수 없어요. 게시글은 지워지지 않아요.',
                confirmLabel: '삭제',
              }}
              doneMessage="비교를 삭제했어요."
              isDanger
              action={() => deleteUserComparison(userId, comparison.id)}
              className={`${BUTTON_CLASS} border-(--point-error) text-(--point-error)`}
            >
              삭제
            </ConfirmActionButton>
          )}
          {!editor && (
            <button
              type="button"
              onClick={() => setEditor({ editing: null })}
              className={`${BUTTON_CLASS} border-transparent bg-(--bg-strong) text-(--text-inverse)`}
            >
              새 비교 등록
            </button>
          )}
        </div>
      </header>

      {comparison ? (
        <ComparisonStats comparison={comparison} />
      ) : (
        <p className="rounded-(--radius-md) border border-(--border-default) p-(--space-md) text-center text-(--text-sub)">
          등록한 비교가 없어요.
        </p>
      )}
      {editor && (
        <UserComparisonEditor
          userId={userId}
          editing={editor.editing}
          comparisonCount={comparisons.length}
          today={today}
          onSaved={handleSaved}
          onClose={() => setEditor(null)}
        />
      )}
    </section>
  );
}

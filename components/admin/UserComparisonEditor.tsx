'use client';

import { useEffect, useRef, useState, useTransition } from 'react';

import { FieldError } from '@/components/auth/FieldError';
import { ConfirmDialog } from '@/components/common/ConfirmDialog';
import { getPeriodErrors, MAX_COMPARISON_COUNT } from '@/components/growth/comparison-rules';
import { ComparisonForm } from '@/components/growth/ComparisonForm';
import { ComparisonSummaryForm } from '@/components/growth/ComparisonSummaryForm';
import { PeriodErrorList } from '@/components/growth/PeriodErrorList';
import { useLeaveGuard } from '@/components/post/useLeaveGuard';

import { saveUserComparison } from './comparison-actions';

import type { DateRange } from '@/components/growth/types';
import type { GrowthComparison } from './types';

type UserComparisonEditorProps = {
  userId: string;
  editing: GrowthComparison | null; // null이면 새로 등록한다
  comparisonCount: number;
  today: string;
  onSaved: (comparisonId: number) => void;
  onClose: () => void;
};

export function UserComparisonEditor({
  userId,
  editing,
  comparisonCount,
  today,
  onSaved,
  onClose,
}: UserComparisonEditorProps) {
  const [before, setBefore] = useState<DateRange | null>(editing?.input.before ?? null);
  const [after, setAfter] = useState<DateRange | null>(editing?.input.after ?? null);
  const [summary, setSummary] = useState(editing?.input.summary ?? '');
  const [saveError, setSaveError] = useState('');
  const [leave, setLeave] = useState<(() => void) | null>(null);
  const [isPending, startTransition] = useTransition();
  const editorRef = useRef<HTMLDivElement>(null);

  const isFull = comparisonCount >= MAX_COMPARISON_COUNT;
  const isBlocked = !editing && isFull;
  const errors = getPeriodErrors(before, after, today);
  const saved = editing?.input ?? { before: null, after: null, summary: '' };
  const isDirty = JSON.stringify({ before, after, summary }) !== JSON.stringify(saved);
  const allowLeave = useLeaveGuard(isDirty, (next) => setLeave(() => next));

  // 입력 칸은 비교 그래프 아래에 펼쳐지므로 보이는 곳까지 화면을 내린다
  useEffect(() => {
    editorRef.current?.scrollIntoView({ block: 'nearest' });
    editorRef.current?.focus({ preventScroll: true });
  }, []);

  const handleCancel = () => {
    if (isDirty) setLeave(() => onClose);
    else onClose();
  };

  const handleSave = () => {
    if (!before || !after) return;
    setSaveError('');
    startTransition(async () => {
      try {
        const result = await saveUserComparison(userId, { before, after, summary }, editing?.id);
        if (result.ok) onSaved(result.comparisonId);
        else setSaveError(result.message);
      } catch (error) {
        console.error('[UserComparisonEditor]', error);
        setSaveError('비교를 저장하지 못했어요. 인터넷 연결을 확인해 주세요.');
      }
    });
  };

  return (
    <div
      ref={editorRef}
      tabIndex={-1}
      className="outline-none grid items-start gap-(--space-sm) lg:grid-cols-12"
    >
      <div inert={isPending} className="flex flex-col gap-(--space-sm) lg:col-span-7">
        <ComparisonForm
          title={editing ? `${editing.name} 수정` : 'Before & After 비교 등록'}
          isBlocked={isBlocked}
          countLabel={`${comparisonCount} / ${MAX_COMPARISON_COUNT}개${isFull ? ' (최대)' : ''}`}
          before={before}
          after={after}
          today={today}
          onBeforeChange={setBefore}
          onAfterChange={setAfter}
        />
        <ComparisonSummaryForm
          summary={summary}
          isBlocked={isBlocked}
          isPending={isPending}
          canSave={!isBlocked && before !== null && after !== null && errors.length === 0}
          onChange={setSummary}
          onCancel={handleCancel}
          onSave={handleSave}
        />
        <FieldError id="comparison-save-error" message={saveError} />
      </div>
      <div className="lg:col-span-5">
        <PeriodErrorList errors={errors} isComplete={before !== null && after !== null} />
      </div>
      {leave && (
        <ConfirmDialog
          title="저장하지 않은 내용이 사라져요"
          description="지금 닫으면 입력한 비교 내용이 저장되지 않아요."
          confirmLabel="입력 내용 버리기"
          onConfirm={() => allowLeave(leave)}
          onClose={() => setLeave(null)}
        />
      )}
    </div>
  );
}

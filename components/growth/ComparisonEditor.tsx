'use client';

import { useState, useTransition } from 'react';
import { useRouter } from 'next/navigation';

import { useToast } from '@/components/common/useToast';

import { saveComparison } from './actions';
import { getPeriodErrors, MAX_COMPARISON_COUNT } from './comparison-rules';
import { ComparisonForm } from './ComparisonForm';
import { ComparisonSummaryForm } from './ComparisonSummaryForm';
import { getGrowthHref } from './growth-query';
import { PeriodErrorList } from './PeriodErrorList';

import type { Comparison, DateRange } from './types';

type ComparisonEditorProps = {
  editing: Comparison | null; // null이면 새로 등록한다
  comparisonCount: number;
  countLabel: string;
  today: string;
};

const toRange = ({ startDate, endDate }: DateRange): DateRange => ({ startDate, endDate });

export function ComparisonEditor({
  editing,
  comparisonCount,
  countLabel,
  today,
}: ComparisonEditorProps) {
  const router = useRouter();
  const [before, setBefore] = useState(editing ? toRange(editing.before) : null);
  const [after, setAfter] = useState(editing ? toRange(editing.after) : null);
  const [summary, setSummary] = useState(editing?.changeSummary ?? '');
  const [isPending, startTransition] = useTransition();
  const { toast, showToast } = useToast();

  const isBlocked = !editing && comparisonCount >= MAX_COMPARISON_COUNT;
  const errors = getPeriodErrors(before, after, today);
  const canSave = !isBlocked && before !== null && after !== null && errors.length === 0;

  const resetForm = () => {
    setBefore(null);
    setAfter(null);
    setSummary('');
  };

  const handleCancel = () => {
    if (editing) {
      router.push(getGrowthHref({ isManaging: true, comparisonId: editing.id }), { scroll: false });
    } else {
      resetForm();
    }
  };

  const handleSave = () => {
    if (!before || !after) return;
    startTransition(async () => {
      try {
        const result = await saveComparison({ before, after, summary }, editing?.id);
        if (!result.ok) {
          showToast(result.message);
          return;
        }
        showToast(editing ? '비교를 수정했어요.' : '새 비교를 등록했어요.');
        if (!editing) resetForm();
        router.push(getGrowthHref({ isManaging: true, comparisonId: result.comparisonId }));
      } catch {
        showToast('비교를 저장하지 못했어요. 네트워크를 확인해 주세요.');
      }
    });
  };

  return (
    <div id="comparison-form" className="grid items-start gap-(--space-sm) lg:grid-cols-12">
      <div className="flex flex-col gap-(--space-sm) lg:col-span-7">
        <ComparisonForm
          title={editing ? `${editing.name} 수정` : 'Before & After 비교 등록'}
          isBlocked={isBlocked}
          countLabel={countLabel}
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
          canSave={canSave}
          onChange={setSummary}
          onCancel={handleCancel}
          onSave={handleSave}
        />
      </div>
      <div className="lg:col-span-5">
        <PeriodErrorList errors={errors} isComplete={before !== null && after !== null} />
      </div>
      {toast}
    </div>
  );
}

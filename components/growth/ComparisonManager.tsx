import { MAX_COMPARISON_COUNT } from './comparison-rules';
import { ComparisonEditor } from './ComparisonEditor';
import { ComparisonManagerHeading } from './ComparisonManagerHeading';
import { RegisteredComparisonSection } from './RegisteredComparisonSection';

import type { GrowthQuery } from './growth-query';
import type { Comparison } from './types';

type ComparisonManagerProps = {
  comparisons: Comparison[];
  query: GrowthQuery;
  today: string;
};

export function ComparisonManager({ comparisons, query, today }: ComparisonManagerProps) {
  const count = comparisons.length;
  const isFull = count >= MAX_COMPARISON_COUNT;
  const countLabel = `${count} / ${MAX_COMPARISON_COUNT}개${isFull ? ' (최대)' : ''}`;
  const requested = comparisons.find(({ id }) => id === query.comparisonId);
  const selected = requested ?? comparisons[0];
  const editing = query.isEditing && requested ? requested : null;

  return (
    <main className="w-full flex-1">
      <ComparisonManagerHeading countLabel={countLabel} />
      <div className="page flex flex-col gap-(--space-sm)">
        <RegisteredComparisonSection comparisons={comparisons} selected={selected} />
        <ComparisonEditor
          key={editing?.id ?? 'new'}
          editing={editing}
          comparisonCount={count}
          countLabel={countLabel}
          today={today}
        />
      </div>
    </main>
  );
}

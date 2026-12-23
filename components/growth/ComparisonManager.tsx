import { ComparisonForm } from './ComparisonForm';
import { ComparisonManagerHeading } from './ComparisonManagerHeading';
import { ComparisonSummaryForm } from './ComparisonSummaryForm';
import { PeriodErrorList } from './PeriodErrorList';
import { RegisteredComparisonSection } from './RegisteredComparisonSection';

import type { ComparisonDetail, DateRange, PeriodError, RegisteredComparison } from './types';

const MAX_COMPARISON_COUNT = 3;

type ComparisonManagerProps = {
  comparisons: RegisteredComparison[];
  selectedDetail: ComparisonDetail;
  errors: PeriodError[];
  calendarMonth: string;
  selectedPeriod: DateRange;
};

export function ComparisonManager({
  comparisons,
  selectedDetail,
  errors,
  calendarMonth,
  selectedPeriod,
}: ComparisonManagerProps) {
  const isFull = comparisons.length >= MAX_COMPARISON_COUNT;
  const countLabel = `${comparisons.length} / ${MAX_COMPARISON_COUNT}개${isFull ? ' (최대)' : ''}`;

  return (
    <main className="w-full flex-1">
      <ComparisonManagerHeading maxCount={MAX_COMPARISON_COUNT} countLabel={countLabel} />
      <div className="page flex flex-col gap-(--space-sm)">
        <RegisteredComparisonSection
          comparisons={comparisons}
          selectedDetail={selectedDetail}
          maxCount={MAX_COMPARISON_COUNT}
        />
        <div className="grid items-start gap-(--space-sm) lg:grid-cols-12">
          <div className="flex flex-col gap-(--space-sm) lg:col-span-7">
            <ComparisonForm
              isFull={isFull}
              maxCount={MAX_COMPARISON_COUNT}
              countLabel={countLabel}
              calendarMonth={calendarMonth}
              selectedPeriod={selectedPeriod}
            />
            <ComparisonSummaryForm />
          </div>
          <div className="lg:col-span-5">
            <PeriodErrorList errors={errors} maxCount={MAX_COMPARISON_COUNT} />
          </div>
        </div>
      </div>
    </main>
  );
}

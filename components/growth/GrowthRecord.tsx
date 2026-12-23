import { ComparisonSection } from './ComparisonSection';
import { GrowthHeading } from './GrowthHeading';
import { TimelineSection } from './TimelineSection';

import type { Comparison, DateRange, GrowthSummary, TimelineEvent } from './types';

type GrowthRecordProps = {
  summary: GrowthSummary;
  comparison: Comparison;
  comparisonCount: number;
  events: TimelineEvent[];
  calendarMonth: string;
  selectedPeriod: DateRange;
  isPeriodDialogOpen?: boolean;
};

export function GrowthRecord({
  summary,
  comparison,
  comparisonCount,
  events,
  calendarMonth,
  selectedPeriod,
  isPeriodDialogOpen = false,
}: GrowthRecordProps) {
  return (
    <main className="page w-full flex-1">
      <GrowthHeading summary={summary} />
      <ComparisonSection comparison={comparison} comparisonCount={comparisonCount} />
      <TimelineSection
        events={events}
        calendarMonth={calendarMonth}
        selectedPeriod={selectedPeriod}
        isPeriodDialogOpen={isPeriodDialogOpen}
      />
    </main>
  );
}

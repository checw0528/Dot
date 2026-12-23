import { ComparisonSection } from './ComparisonSection';
import { getTimelinePeriod } from './growth-query';
import { getPostsInRange } from './growth-stats';
import { GrowthHeading } from './GrowthHeading';
import { TimelineSection } from './TimelineSection';

import type { GrowthQuery } from './growth-query';
import type { Comparison, GrowthPost, GrowthSummary } from './types';

type GrowthRecordProps = {
  summary: GrowthSummary;
  comparisons: Comparison[];
  posts: GrowthPost[];
  workTypes: string[];
  query: GrowthQuery;
  today: string;
};

export function GrowthRecord({
  summary,
  comparisons,
  posts,
  workTypes,
  query,
  today,
}: GrowthRecordProps) {
  const period = getTimelinePeriod(query, today);

  return (
    <main className="page w-full flex-1">
      <GrowthHeading summary={summary} />
      <ComparisonSection comparisons={comparisons} query={query} />
      <TimelineSection
        posts={getPostsInRange(posts, period)}
        workTypes={workTypes}
        period={period}
        query={query}
        today={today}
      />
    </main>
  );
}

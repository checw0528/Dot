import type { Metadata } from 'next';
import { redirect } from 'next/navigation';
import { Suspense } from 'react';

import { ComparisonManager } from '@/components/growth/ComparisonManager';
import { parseGrowthQuery } from '@/components/growth/growth-query';
import { GrowthRecord } from '@/components/growth/GrowthRecord';
import { getGrowthData } from '@/components/growth/queries';
import { getTodayInKorea } from '@/components/schedule/calendar';
import { getCurrentUser } from '@/lib/auth';
import { ROUTES } from '@/lib/routes';

export const metadata: Metadata = {
  title: '성장 기록',
  description: '작업물 통계, Before & After 비교, 활동 타임라인',
};

type GrowthPageProps = {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
};

export default function GrowthPage({ searchParams }: GrowthPageProps) {
  return (
    <Suspense>
      <GrowthContent searchParams={searchParams} />
    </Suspense>
  );
}

async function GrowthContent({ searchParams }: GrowthPageProps) {
  const [searchValues, user] = await Promise.all([searchParams, getCurrentUser()]);
  if (!user) redirect(`${ROUTES.login}?next=${encodeURIComponent(ROUTES.growth)}`);

  const query = parseGrowthQuery(searchValues);
  const { posts, workTypes, comparisons, summary } = await getGrowthData(user.id);
  const today = getTodayInKorea();

  if (query.isManaging) {
    return <ComparisonManager comparisons={comparisons} query={query} today={today} />;
  }

  return (
    <GrowthRecord
      summary={summary}
      comparisons={comparisons}
      posts={posts}
      workTypes={workTypes}
      query={query}
      today={today}
    />
  );
}

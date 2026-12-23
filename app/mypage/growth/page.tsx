import { Suspense } from 'react';

import { ComparisonManager } from '@/components/growth/ComparisonManager';
import { GrowthRecord } from '@/components/growth/GrowthRecord';
import {
  MOCK_CALENDAR_MONTH,
  MOCK_COMPARISON,
  MOCK_COMPARISON_COUNT,
  MOCK_COMPARISON_DETAIL,
  MOCK_GROWTH_SUMMARY,
  MOCK_PERIOD_ERRORS,
  MOCK_REGISTERED_COMPARISONS,
  MOCK_SELECTED_PERIOD,
  MOCK_TIMELINE_EVENTS,
} from '@/components/growth/mock-data';

type GrowthPageProps = {
  searchParams: Promise<{ preview?: string | string[] }>;
};

export default function GrowthPage({ searchParams }: GrowthPageProps) {
  return (
    <Suspense>
      <GrowthContent searchParams={searchParams} />
    </Suspense>
  );
}

// TODO: 데이터를 연결하면 preview를 지우고 가짜 데이터 대신 조회한 값을 넘긴다.
// 화면 확인용 주소: /mypage/growth, ?preview=empty, ?preview=period, ?preview=manage
async function GrowthContent({ searchParams }: GrowthPageProps) {
  const { preview } = await searchParams;

  if (preview === 'manage') {
    return (
      <ComparisonManager
        comparisons={MOCK_REGISTERED_COMPARISONS}
        selectedDetail={MOCK_COMPARISON_DETAIL}
        errors={MOCK_PERIOD_ERRORS}
        calendarMonth={MOCK_CALENDAR_MONTH}
        selectedPeriod={MOCK_SELECTED_PERIOD}
      />
    );
  }

  return (
    <GrowthRecord
      summary={MOCK_GROWTH_SUMMARY}
      comparison={MOCK_COMPARISON}
      comparisonCount={MOCK_COMPARISON_COUNT}
      events={preview === 'empty' ? [] : MOCK_TIMELINE_EVENTS}
      calendarMonth={MOCK_CALENDAR_MONTH}
      selectedPeriod={MOCK_SELECTED_PERIOD}
      isPeriodDialogOpen={preview === 'period'}
    />
  );
}

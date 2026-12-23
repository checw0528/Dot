'use client';

import { useRouter } from 'next/navigation';

import { getGrowthHref } from './growth-query';
import { PeriodPicker } from './PeriodPicker';

import type { ReactNode } from 'react';
import type { GrowthQuery } from './growth-query';
import type { DateRange } from './types';

type TimelinePeriodPickerProps = {
  children: ReactNode;
  period: DateRange;
  query: GrowthQuery;
  today: string;
};

export function TimelinePeriodPicker({
  children,
  period,
  query,
  today,
}: TimelinePeriodPickerProps) {
  const router = useRouter();

  const handleApply = (customPeriod: DateRange) =>
    router.push(getGrowthHref({ ...query, range: 'custom', customPeriod }), { scroll: false });

  return (
    <PeriodPicker
      title="기간 맞춤설정"
      triggerLabel="타임라인 기간 설정"
      triggerClassName="block cursor-pointer"
      period={period}
      today={today}
      onApply={handleApply}
    >
      {children}
    </PeriodPicker>
  );
}

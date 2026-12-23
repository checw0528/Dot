import Link from 'next/link';
import { ArrowLeft, Columns2 } from 'lucide-react';

import { ROUTES } from '@/lib/routes';

import { MAX_COMPARISON_COUNT } from './comparison-rules';
import { getGrowthHref } from './growth-query';
import { GrowthBadge } from './GrowthBadge';

type ComparisonManagerHeadingProps = {
  countLabel: string;
};

export function ComparisonManagerHeading({ countLabel }: ComparisonManagerHeadingProps) {
  return (
    <div className="flex min-h-14 flex-wrap items-center justify-between gap-(--space-xs) border-b border-(--border-default) px-(--page-padding-x) py-(--space-xs) text-(length:--fs-body-sub) font-medium tracking-tight">
      <div className="flex flex-wrap items-center gap-(--space-xs)">
        <Link
          href={ROUTES.growth}
          className="flex h-9.5 items-center gap-1 rounded-(--radius-sm) border border-(--border-default) px-3.5"
        >
          <ArrowLeft className="size-3.5" aria-hidden />
          나가기
        </Link>
        <h1 className="border-l border-(--border-default) pl-(--space-xs)">
          Before & After 안내 및 관리
        </h1>
        <GrowthBadge tone="sub">최대 {MAX_COMPARISON_COUNT}개 제한</GrowthBadge>
      </div>
      <div className="flex items-center gap-(--space-xs)">
        <GrowthBadge tone="error">{countLabel}</GrowthBadge>
        <Link
          href={`${getGrowthHref({ isManaging: true })}#comparison-form`}
          className="flex h-8 items-center gap-1.5 rounded-(--radius-sm) bg-(--button-primary) px-3.5 text-(--text-inverse)"
        >
          <Columns2 className="size-3.5" aria-hidden />새 비교 등록
        </Link>
      </div>
    </div>
  );
}

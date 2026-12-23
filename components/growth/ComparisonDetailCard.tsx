import Link from 'next/link';
import { ArrowRight } from 'lucide-react';

import { DeleteComparisonButton } from './DeleteComparisonButton';
import { formatRange } from './growth-dates';
import { getGrowthHref } from './growth-query';
import { formatChange } from './growth-stats';

import type { Comparison } from './types';

type ComparisonDetailCardProps = {
  comparison: Comparison;
};

export function ComparisonDetailCard({ comparison }: ComparisonDetailCardProps) {
  const { id, name, before, after, changeSummary } = comparison;
  const difference = after.totalCount - before.totalCount;
  // Before가 0건이면 몇 % 늘었는지 계산할 수 없어 건수로 보여준다.
  const changeLabel =
    before.totalCount === 0
      ? `${formatChange(difference)}건`
      : `${formatChange(Math.round((difference / before.totalCount) * 100))}%`;
  const ratioText = after.workTypeRatios
    .map(({ name: workType, percent }) => `${workType} ${percent}%`)
    .join(' · ');

  return (
    <article className="flex h-full flex-col justify-between gap-1 rounded-(--radius-sm) border border-(--text-muted) bg-(--border-default) p-(--space-xs) text-(length:--fs-body-sub) leading-5.5 tracking-tight">
      <div>
        <div className="flex items-center justify-between gap-(--space-xs)">
          <h3 className="text-(length:--fs-h3) leading-7 font-medium">{name}</h3>
          <div className="flex gap-1">
            <Link
              href={`${getGrowthHref({ isManaging: true, comparisonId: id, isEditing: true })}#comparison-form`}
              className="type-caption flex h-5.5 shrink-0 items-center rounded-full border border-(--text-muted) bg-(--bg-default) px-2.5"
            >
              수정하기
            </Link>
            <DeleteComparisonButton key={id} comparisonId={id} name={name} />
          </div>
        </div>
        <p className="type-caption flex flex-wrap items-center gap-x-1 text-(--text-sub)">
          Before: {formatRange(before)} ({before.totalCount}건)
          <ArrowRight className="size-3" aria-hidden />
          After: {formatRange(after)} ({after.totalCount}건)
        </p>
        <p className="mt-0.5 font-medium wrap-break-word whitespace-pre-line">
          {changeSummary || '아직 입력한 변화 요약이 없어요.'}
        </p>
      </div>
      <dl className="grid gap-(--space-xs) font-medium sm:grid-cols-3">
        <div className="rounded-(--radius-sm) bg-(--bg-default) px-(--space-xs) py-1">
          <dt className="type-caption">작성 건수</dt>
          <dd className="flex items-center gap-1">
            {before.totalCount}건 <ArrowRight className="size-3.5" aria-label="에서" />
            {after.totalCount}건 ({changeLabel})
          </dd>
        </div>
        <div className="rounded-(--radius-sm) bg-(--bg-default) px-(--space-xs) py-1 sm:col-span-2">
          <dt className="type-caption">After 작성 분야 비중</dt>
          <dd>{after.totalCount === 0 ? '이 기간에 게시한 글이 없어요.' : ratioText}</dd>
        </div>
      </dl>
    </article>
  );
}

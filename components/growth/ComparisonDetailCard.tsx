import { ArrowRight } from 'lucide-react';

import { WORK_TYPE_LABELS } from './work-types';

import type { ComparisonDetail } from './types';

type ComparisonDetailCardProps = {
  detail: ComparisonDetail;
};

export function ComparisonDetailCard({ detail }: ComparisonDetailCardProps) {
  const { name, title, before, after, changeSummary, workTypeRatios } = detail;
  const growthPercent = Math.round(((after.postCount - before.postCount) / before.postCount) * 100);
  const ratioText = workTypeRatios
    .map(({ workType, percent }) => `${WORK_TYPE_LABELS[workType]} ${percent}%`)
    .join(' · ');

  return (
    <article className="flex h-full flex-col justify-between gap-1 rounded-(--radius-sm) border border-(--text-muted) bg-(--border-default) p-(--space-xs) text-(length:--fs-body-sub) leading-5.5 tracking-tight">
      <div>
        <div className="flex items-center justify-between gap-(--space-xs)">
          <h3 className="text-(length:--fs-h3) leading-7 font-medium">
            {name} · {title}
          </h3>
          <button
            type="button"
            className="type-caption h-5.5 shrink-0 cursor-pointer rounded-full border border-(--point-error) bg-(--bg-default) px-2.5 text-(--point-error)"
          >
            삭제하기
          </button>
        </div>
        <p className="type-caption flex flex-wrap items-center gap-x-1 text-(--text-sub)">
          Before: {before.startDate} ~ {before.endDate} ({before.postCount}건)
          <ArrowRight className="size-3" aria-hidden />
          After: {after.startDate} ~ {after.endDate} ({after.postCount}건)
        </p>
        <p className="mt-0.5 font-medium">{changeSummary}</p>
      </div>
      <dl className="grid gap-(--space-xs) font-medium sm:grid-cols-3">
        <div className="rounded-(--radius-sm) bg-(--bg-default) px-(--space-xs) py-1">
          <dt className="type-caption">작성 건수</dt>
          <dd className="flex items-center gap-1">
            {before.postCount}건 <ArrowRight className="size-3.5" aria-label="에서" />
            {after.postCount}건 (+{growthPercent}%)
          </dd>
        </div>
        <div className="rounded-(--radius-sm) bg-(--bg-default) px-(--space-xs) py-1 sm:col-span-2">
          <dt className="type-caption">작성 분야 비중</dt>
          <dd>{ratioText}</dd>
        </div>
      </dl>
    </article>
  );
}

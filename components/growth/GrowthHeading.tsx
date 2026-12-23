import { ArrowLeft } from 'lucide-react';

import type { GrowthSummary } from './types';

type GrowthHeadingProps = {
  summary: GrowthSummary;
};

export function GrowthHeading({ summary }: GrowthHeadingProps) {
  return (
    <div className="mt-(--space-sm) flex flex-wrap items-end justify-between gap-(--space-xs) border-b border-(--text-muted) pb-(--space-xs)">
      <div>
        <div className="flex flex-wrap gap-1 text-(length:--fs-body-sub) leading-5 tracking-tight">
          <span className="rounded-(--radius-sm) border border-(--border-default) px-(--space-xs) py-0.75">
            개인 성장 기록
          </span>
          <span className="rounded-(--radius-sm) border border-(--border-default) px-(--space-xs) py-0.75 text-(--text-sub)">
            총 {summary.postCount}건의 작업물 · 최근 {summary.latestDate}
          </span>
        </div>
        <h1 className="mt-1 text-(length:--fs-h2) leading-9 font-medium tracking-tight">
          마이페이지 · 개인 성장 기록
        </h1>
        <p className="mt-1 text-(length:--fs-body-sub) leading-5.5 tracking-tight text-(--text-sub)">
          내 작업물 통계, Before & After 비교, 활동 타임라인과 성장 흐름을 한눈에 확인하세요.
        </p>
      </div>
      {/* TODO: lib/routes.ts가 생기면 <Link href={ROUTES.mypage}>로 바꾼다. */}
      <button
        type="button"
        className="flex h-9.5 cursor-pointer items-center gap-1 rounded-(--radius-sm) border border-(--border-default) bg-(--bg-default) px-3.5 text-(length:--fs-body-sub) font-medium"
      >
        <ArrowLeft className="size-3.5" aria-hidden />
        나가기
      </button>
    </div>
  );
}

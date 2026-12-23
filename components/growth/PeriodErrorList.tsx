import { CircleCheck, Info } from 'lucide-react';

import { MAX_COMPARISON_COUNT } from './comparison-rules';

import type { PeriodError } from './types';

type PeriodErrorListProps = {
  errors: PeriodError[];
  isComplete: boolean;
};

export function PeriodErrorList({ errors, isComplete }: PeriodErrorListProps) {
  return (
    <section aria-label="기간 오류 안내">
      <div
        aria-live="polite"
        className="flex flex-col rounded-(--radius-md) border border-(--text-muted) p-(--space-sm) lg:min-h-90"
      >
        {errors.length > 0 ? (
          <ul className="flex flex-col gap-(--space-xs)">
            {errors.map(({ id, title, label, value, message }) => (
              <li
                key={id}
                className="rounded-(--radius-sm) border border-(--point-error) bg-(--point-error-bg) px-(--space-xs) py-1.5"
              >
                <div className="flex items-center justify-between gap-(--space-xs)">
                  <h3 className="text-(length:--fs-body-sub) leading-5.5 font-medium tracking-tight">
                    {title}
                  </h3>
                  <span className="type-caption text-(--point-error)">{label}</span>
                </div>
                <p className="type-caption mt-1 rounded-(--radius-sm) border border-(--point-error) bg-(--bg-default) px-(--space-xs) py-0.75">
                  {value}
                </p>
                <p className="type-caption mt-0.5 text-(--point-error)">{message}</p>
              </li>
            ))}
          </ul>
        ) : (
          <p className="m-auto flex items-center gap-1.5 text-(length:--fs-body-sub) leading-5.5 text-(--text-sub)">
            {isComplete ? (
              <CircleCheck className="size-4 shrink-0" aria-hidden />
            ) : (
              <Info className="size-4 shrink-0" aria-hidden />
            )}
            {isComplete
              ? '기간이 올바르게 설정됐어요.'
              : 'Before와 After 기간을 고르면 문제가 있는지 바로 알려드려요.'}
          </p>
        )}
      </div>
      <div className="mt-(--space-xs) flex items-center justify-between gap-(--space-xs) border-t border-(--text-muted) px-(--space-sm) pt-0.5 text-(length:--fs-body-sub) leading-5.5 tracking-tight">
        <p className="text-(--text-sub)">
          최대 {MAX_COMPARISON_COUNT}개 · 기간 12개월 이내 · Before/After 기간 중복 불가 · 미래 제한
        </p>
        <a
          href="#registered-comparison"
          className="flex h-7.5 shrink-0 items-center rounded-(--radius-sm) bg-(--bg-strong) px-3 font-medium text-(--text-inverse)"
        >
          기존 비교 선택
        </a>
      </div>
    </section>
  );
}

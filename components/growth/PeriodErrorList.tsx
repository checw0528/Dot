import type { PeriodError } from './types';

type PeriodErrorListProps = {
  errors: PeriodError[];
  maxCount: number;
};

export function PeriodErrorList({ errors, maxCount }: PeriodErrorListProps) {
  return (
    <section aria-label="기간 오류 안내">
      <ul className="flex flex-col gap-(--space-xs) rounded-(--radius-md) border border-(--text-muted) p-(--space-sm) lg:min-h-112.5">
        {errors.map(({ id, title, label, value, messages }) => (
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
            {messages.map((message) => (
              <p key={message} className="type-caption mt-0.5 text-(--point-error)">
                {message}
              </p>
            ))}
          </li>
        ))}
      </ul>
      <div className="mt-(--space-xs) flex items-center justify-between gap-(--space-xs) border-t border-(--text-muted) px-(--space-sm) pt-0.5 text-(length:--fs-body-sub) leading-5.5 tracking-tight">
        <p className="text-(--text-sub)">
          최대 {maxCount}개 · 기간 12개월 이내 · Before/After 기간 중복 불가 · 미래 제한
        </p>
        <button
          type="button"
          className="h-7.5 shrink-0 cursor-pointer rounded-(--radius-sm) bg-(--bg-strong) px-3 font-medium text-(--text-inverse)"
        >
          기존 비교 선택
        </button>
      </div>
    </section>
  );
}

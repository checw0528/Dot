import { MAX_SUMMARY_LENGTH } from './comparison-rules';

type ComparisonSummaryFormProps = {
  summary: string;
  isBlocked: boolean;
  isPending: boolean;
  canSave: boolean;
  onChange: (summary: string) => void;
  onCancel: () => void;
  onSave: () => void;
};

export function ComparisonSummaryForm({
  summary,
  isBlocked,
  isPending,
  canSave,
  onChange,
  onCancel,
  onSave,
}: ComparisonSummaryFormProps) {
  return (
    <section className="rounded-(--radius-md) border border-(--text-muted) p-(--space-sm)">
      <div className="flex items-center justify-between">
        <label
          htmlFor="comparison-summary"
          className="text-(length:--fs-h3) leading-7 font-medium tracking-tight"
        >
          변화 요약 입력
        </label>
        <span className="type-caption text-(--text-sub)">
          {summary.length} / {MAX_SUMMARY_LENGTH}
        </span>
      </div>
      <textarea
        id="comparison-summary"
        value={summary}
        maxLength={MAX_SUMMARY_LENGTH}
        disabled={isBlocked}
        onChange={(event) => onChange(event.target.value)}
        placeholder="Before & After 기간에서의 주된 변화, 회고, 개선 성과 등을 자유롭게 입력해 주세요..."
        className="mt-1 block h-21 w-full resize-none rounded-(--radius-sm) border border-(--text-muted) bg-(--bg-sub) p-(--space-xs) text-(length:--fs-body-sub) leading-5.5 tracking-tight placeholder:text-(--text-sub) disabled:opacity-50"
      />
      <div className="mt-(--space-xs) flex justify-end gap-1 text-(length:--fs-body-sub) font-medium tracking-tight">
        <button
          type="button"
          onClick={onCancel}
          disabled={isPending}
          className="h-7.5 cursor-pointer rounded-(--radius-sm) border border-(--text-muted) px-3"
        >
          취소
        </button>
        <button
          type="button"
          onClick={onSave}
          disabled={!canSave || isPending}
          className="h-7.5 cursor-pointer rounded-(--radius-sm) bg-(--bg-strong) px-3.5 text-(--text-inverse) disabled:cursor-not-allowed disabled:opacity-40"
        >
          {isPending ? '저장 중...' : '비교 저장하기'}
        </button>
      </div>
    </section>
  );
}

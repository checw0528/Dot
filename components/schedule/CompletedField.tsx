import { Check } from 'lucide-react';

type CompletedFieldProps = {
  defaultChecked: boolean;
};

export function CompletedField({ defaultChecked }: CompletedFieldProps) {
  return (
    <label className="flex cursor-pointer items-center gap-(--space-xs) rounded-(--radius-md) border border-(--border-default) bg-(--bg-sub) px-3 py-(--space-xs) leading-4.5">
      <span className="relative flex">
        <input
          type="checkbox"
          name="isCompleted"
          value="true"
          defaultChecked={defaultChecked}
          className="peer size-4 cursor-pointer appearance-none rounded-(--radius-pill) border border-(--border-default) bg-(--bg-default) checked:border-(--bg-strong) checked:bg-(--bg-strong)"
        />
        <Check className="pointer-events-none absolute hidden size-4 p-0.5 text-(--text-inverse) peer-checked:block" />
      </span>
      <span className="flex flex-col">
        <span className="font-bold">완료 처리</span>
        <span className="text-(length:--fs-caption) text-(--text-sub)">
          체크하면 디데이 목록에 &apos;완료&apos; 상태로 표시돼요.
        </span>
      </span>
    </label>
  );
}

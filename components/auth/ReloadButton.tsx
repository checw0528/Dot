'use client';

export function ReloadButton() {
  return (
    <button
      type="button"
      onClick={() => window.location.reload()}
      className="cursor-pointer rounded-(--radius-sm) bg-(--button-primary) px-(--space-md) py-(--space-xs) text-(length:--fs-body-sub) font-medium text-(--text-inverse)"
    >
      다시 불러오기
    </button>
  );
}

import { Save } from 'lucide-react';

type SettingSaveBarProps = {
  unsavedCount: number;
  isSaving: boolean;
  onReset: () => void;
  onSave: () => void;
};

export function SettingSaveBar({ unsavedCount, isSaving, onReset, onSave }: SettingSaveBarProps) {
  return (
    <div className="flex flex-wrap items-center gap-(--space-xs) text-(length:--fs-caption) leading-4 font-medium">
      <p className="text-(--text-sub)">
        {unsavedCount > 0
          ? `저장하지 않은 변경이 ${unsavedCount}개 있어요.`
          : '추가·수정·삭제한 내용은 저장해야 반영돼요.'}
      </p>
      {unsavedCount > 0 && (
        <button
          type="button"
          onClick={onReset}
          disabled={isSaving}
          className="h-7 cursor-pointer rounded-lg border border-(--border-default) px-3 disabled:cursor-default disabled:opacity-60"
        >
          모두 되돌리기
        </button>
      )}
      <button
        type="button"
        onClick={onSave}
        disabled={unsavedCount === 0 || isSaving}
        className="flex h-7 cursor-pointer items-center gap-1.5 rounded-lg bg-(--bg-strong) px-3.5 text-(--text-inverse) disabled:cursor-default disabled:opacity-60"
      >
        <Save className="size-4" />
        {isSaving ? '저장하는 중이에요' : '변경사항 저장'}
      </button>
    </div>
  );
}

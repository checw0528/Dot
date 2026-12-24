import { Trash2 } from 'lucide-react';

type ScheduleFormFooterProps = {
  isSaving: boolean;
  onDelete?: () => void; // 새로 등록할 때는 없다
  onClose: () => void;
};

export function ScheduleFormFooter({ isSaving, onDelete, onClose }: ScheduleFormFooterProps) {
  return (
    <footer className="flex items-center justify-end gap-(--space-xs) border-t border-(--border-default) pt-(--space-xs) font-bold">
      {onDelete && (
        <button
          type="button"
          onClick={onDelete}
          disabled={isSaving}
          className="mr-auto flex h-8.5 cursor-pointer items-center gap-1 px-3 text-(--point-error) disabled:cursor-default disabled:opacity-60"
        >
          <Trash2 className="size-4" />
          일정 삭제
        </button>
      )}
      <button
        type="button"
        onClick={onClose}
        disabled={isSaving}
        className="h-10.5 cursor-pointer rounded-lg border border-(--border-default) px-(--space-sm) disabled:cursor-default disabled:opacity-60"
      >
        취소
      </button>
      <button
        type="submit"
        disabled={isSaving}
        className="h-10.5 cursor-pointer rounded-lg bg-(--bg-strong) px-(--space-sm) text-(--text-inverse) disabled:cursor-default disabled:opacity-60"
      >
        {isSaving ? '저장하는 중이에요' : '일정 저장'}
      </button>
    </footer>
  );
}

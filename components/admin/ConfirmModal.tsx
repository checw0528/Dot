import { FieldError } from '@/components/auth/FieldError';
import { Modal } from '@/components/mypage/Modal';

export type ConfirmText = { title: string; body: string; confirmLabel: string };

type ConfirmModalProps = {
  text: ConfirmText;
  isDanger?: boolean;
  isPending: boolean;
  errorMessage?: string;
  onConfirm: () => void;
  onClose: () => void;
};

export function ConfirmModal({
  text,
  isDanger = false,
  isPending,
  errorMessage,
  onConfirm,
  onClose,
}: ConfirmModalProps) {
  return (
    <Modal
      label={text.title}
      onClose={onClose}
      isLocked={isPending}
      className="max-w-110 rounded-2xl"
    >
      <div className="flex flex-col gap-(--space-sm) p-(--space-md) text-left text-(length:--fs-body-sub) leading-5.5 font-normal whitespace-normal">
        <h2 className="text-(length:--fs-h4) leading-6.5 font-bold">{text.title}</h2>
        <p className="break-words text-(--text-sub)">{text.body}</p>
        <FieldError id="confirm-error" message={errorMessage} />
        <footer className="flex justify-end gap-(--space-xs) pt-(--space-xs) font-bold">
          <button
            type="button"
            onClick={onClose}
            disabled={isPending}
            className="h-10 cursor-pointer rounded-lg border border-(--border-default) px-(--space-sm) disabled:cursor-default disabled:opacity-60"
          >
            취소
          </button>
          <button
            type="button"
            onClick={onConfirm}
            disabled={isPending}
            className={`h-10 cursor-pointer rounded-lg px-5 text-(--text-inverse) disabled:cursor-default disabled:opacity-60 ${isDanger ? 'bg-(--point-error)' : 'bg-(--bg-strong)'}`}
          >
            {isPending ? '처리하는 중이에요' : text.confirmLabel}
          </button>
        </footer>
      </div>
    </Modal>
  );
}

import { Check, ClipboardList, Trash2, X } from 'lucide-react';

import { Modal } from '@/components/mypage/Modal';

import { DateField } from './DateField';
import { MemoField } from './MemoField';

import type { Schedule, ScheduleType } from './types';

type ScheduleModalProps = {
  schedule: Schedule | null; // null이면 새 일정 등록
  today: string;
  onClose: () => void;
};

const SCHEDULE_TYPES: ScheduleType[] = ['공모전', '자격증', '면접', '기타'];

// 퍼블리싱 단계: 저장과 삭제를 눌러도 창만 닫힌다
export function ScheduleModal({ schedule, today, onClose }: ScheduleModalProps) {
  const title = schedule ? '일정 수정' : '일정 등록';

  return (
    <Modal label={title} onClose={onClose} className="max-w-128 rounded-2xl">
      <form className="flex flex-col gap-(--space-sm) p-(--space-md) text-(length:--fs-body-sub)">
        <header className="flex items-start justify-between border-b border-(--border-default) pb-3">
          <h2 className="flex items-center gap-1 text-(length:--fs-h3) leading-7 font-medium">
            <ClipboardList className="size-5" />
            {title}
          </h2>
          <button
            type="button"
            aria-label="창 닫기"
            onClick={onClose}
            className="flex size-8 cursor-pointer items-center justify-center rounded-lg bg-(--bg-strong) text-(--text-inverse)"
          >
            <X className="size-5" />
          </button>
        </header>

        <label className="flex flex-col gap-1.5">
          <span className="leading-4.5 font-bold">
            제목 <span className="text-(--point-error)">*</span>
          </span>
          <input
            name="title"
            type="text"
            defaultValue={schedule?.title}
            placeholder="예: 14회 UX/UI 공모전"
            className="input"
          />
        </label>

        <DateField defaultDate={schedule?.date ?? ''} today={today} />

        <fieldset>
          <legend className="mb-1.5 leading-4.5 font-bold">
            유형 <span className="text-(--point-error)">*</span>
          </legend>
          <div className="flex flex-wrap gap-1 text-(length:--fs-caption) leading-4 font-medium">
            {SCHEDULE_TYPES.map((type) => (
              <label
                key={type}
                className="flex h-7.5 cursor-pointer items-center rounded-(--radius-pill) border border-(--border-default) bg-(--bg-sub) px-3 text-(--text-sub) has-checked:border-(--bg-strong) has-checked:bg-(--bg-strong) has-checked:text-(--text-inverse) has-focus-visible:outline-2 has-focus-visible:outline-(--point-purple)"
              >
                <input
                  type="radio"
                  name="type"
                  value={type}
                  defaultChecked={type === (schedule?.type ?? '공모전')}
                  className="sr-only"
                />
                {type}
              </label>
            ))}
          </div>
        </fieldset>

        <MemoField defaultMemo={schedule?.memo ?? ''} />

        <label className="flex cursor-pointer items-center gap-(--space-xs) rounded-(--radius-md) border border-(--border-default) bg-(--bg-sub) px-3 py-(--space-xs) leading-4.5">
          <span className="relative flex">
            <input
              type="checkbox"
              name="isDone"
              defaultChecked={schedule?.isDone}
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

        <footer className="flex items-center justify-end gap-(--space-xs) border-t border-(--border-default) pt-(--space-xs) font-bold">
          {schedule && (
            <button
              type="button"
              onClick={onClose}
              className="mr-auto flex h-8.5 cursor-pointer items-center gap-1 px-3 text-(--point-error)"
            >
              <Trash2 className="size-4" />
              일정 삭제
            </button>
          )}
          <button
            type="button"
            onClick={onClose}
            className="h-10.5 cursor-pointer rounded-lg border border-(--border-default) px-(--space-sm)"
          >
            취소
          </button>
          <button
            type="button"
            onClick={onClose}
            className="h-10.5 cursor-pointer rounded-lg bg-(--bg-strong) px-(--space-sm) text-(--text-inverse)"
          >
            일정 저장
          </button>
        </footer>
      </form>
    </Modal>
  );
}

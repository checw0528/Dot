import { X } from 'lucide-react';

import { Modal } from '@/components/mypage/Modal';

import { ScheduleList } from './ScheduleList';

import type { Schedule } from './types';

type DaySchedulesModalProps = {
  schedules: Schedule[];
  today: string;
  onSelect: (schedule: Schedule) => void;
  onClose: () => void;
};

// 하루에 일정이 두 개 이상일 때 어떤 일정을 열지 고른다
export function DaySchedulesModal({ schedules, today, onSelect, onClose }: DaySchedulesModalProps) {
  const title = `${schedules[0].date.replaceAll('-', '.')} 일정`;

  return (
    <Modal label={title} onClose={onClose} className="max-w-128 rounded-2xl">
      <div className="flex flex-col gap-(--space-sm) p-(--space-md)">
        <header className="flex items-start justify-between border-b border-(--border-default) pb-3">
          <h2 className="text-(length:--fs-h3) leading-7 font-medium">{title}</h2>
          <button
            type="button"
            aria-label="창 닫기"
            onClick={onClose}
            className="flex size-8 cursor-pointer items-center justify-center rounded-lg bg-(--bg-strong) text-(--text-inverse)"
          >
            <X className="size-5" />
          </button>
        </header>
        <ScheduleList schedules={schedules} today={today} onSelect={onSelect} />
      </div>
    </Modal>
  );
}

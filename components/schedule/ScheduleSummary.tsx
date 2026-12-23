import { getDaysLeft, getScheduleNotice } from './calendar';
import { DdayBadge } from './DdayBadge';
import { SCHEDULE_TYPE_LABELS } from './schemas';

import type { Schedule } from './types';

type ScheduleSummaryProps = {
  schedule: Schedule;
  today: string;
};

// 디데이 배지 + 제목 + 남은 날짜 안내. 버튼 안에도 들어가서 span으로만 만든다
export function ScheduleSummary({ schedule, today }: ScheduleSummaryProps) {
  const notice = getScheduleNotice(schedule, today);

  return (
    <span className="flex min-w-0 flex-1 items-start gap-(--space-xs)">
      <DdayBadge daysLeft={getDaysLeft(schedule.date, today)} isCompleted={schedule.isCompleted} />
      <span className="flex min-w-0 flex-col gap-0.5">
        <span className="text-(length:--fs-body-sub) leading-4.5 break-words">
          <span className={notice ? 'font-bold' : 'font-medium'}>{schedule.title}</span> {notice}
        </span>
        <span className="text-(length:--fs-caption) leading-4 font-medium text-(--text-sub)">
          {SCHEDULE_TYPE_LABELS[schedule.type]} · {schedule.date.replaceAll('-', '.')}
        </span>
      </span>
    </span>
  );
}

import { getMySchedules } from './queries';
import { ScheduleBoard } from './ScheduleBoard';
import { ScheduleLoadError } from './ScheduleLoadError';
import { UpcomingSchedules } from './UpcomingSchedules';

// 일정 화면: 왼쪽에 큰 달력, 오른쪽에 같은 높이의 다가오는 일정
export async function MySchedule() {
  const result = await getMySchedules();
  if (!result) return <ScheduleLoadError className="min-h-124" />;

  return (
    <div className="grid grid-cols-1 gap-(--space-md) xl:grid-cols-[minmax(0,1fr)_340px]">
      <ScheduleBoard schedules={result.schedules} today={result.today} />
      {/* 일정이 많아도 달력보다 길어지지 않게, 넓은 화면에서는 목록만 스크롤한다 */}
      <div className="xl:relative">
        <div className="overflow-y-auto rounded-(--radius-md) border border-(--border-default) p-(--space-sm) xl:absolute xl:inset-0">
          <UpcomingSchedules schedules={result.schedules} today={result.today} isFull />
        </div>
      </div>
    </div>
  );
}

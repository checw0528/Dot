import { getMySchedules } from './queries';
import { ScheduleCalendar } from './ScheduleCalendar';
import { ScheduleLoadError } from './ScheduleLoadError';

export async function MyScheduleCalendar() {
  const result = await getMySchedules();
  if (!result) return <ScheduleLoadError className="min-h-124" />;

  return <ScheduleCalendar schedules={result.schedules} today={result.today} />;
}

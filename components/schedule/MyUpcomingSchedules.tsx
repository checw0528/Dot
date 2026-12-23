import { getMySchedules } from './queries';
import { UpcomingSchedules } from './UpcomingSchedules';
import { ScheduleLoadError } from './ScheduleLoadError';

export async function MyUpcomingSchedules() {
  const result = await getMySchedules();
  if (!result) return <ScheduleLoadError />;

  return <UpcomingSchedules schedules={result.schedules} today={result.today} />;
}

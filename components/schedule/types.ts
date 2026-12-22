export type ScheduleType = '공모전' | '자격증' | '면접' | '기타';

export type Schedule = {
  id: string;
  title: string;
  date: string; // YYYY-MM-DD
  type: ScheduleType;
  memo: string;
  isDone: boolean;
  notice: string;
  noticeTime: string;
};

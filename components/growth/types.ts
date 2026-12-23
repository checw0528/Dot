// 날짜는 모두 한국 시간 기준 'YYYY-MM-DD'이다. 화면에는 formatDots로 바꿔 보여준다.
export type DateRange = {
  startDate: string;
  endDate: string;
};

export type GrowthSummary = {
  postCount: number;
  latestDate: string | null;
};

export type MonthlyCount = {
  month: string;
  count: number;
};

export type WorkTypeRatio = {
  name: string;
  percent: number;
};

export type PeriodStats = DateRange & {
  totalCount: number;
  monthlyCounts: MonthlyCount[];
  workTypeRatios: WorkTypeRatio[];
};

export type Comparison = {
  id: number;
  name: string;
  before: PeriodStats;
  after: PeriodStats;
  changeSummary: string;
};

export type ComparisonInput = {
  before: DateRange;
  after: DateRange;
  summary: string;
};

export type GrowthPost = {
  id: number;
  date: string;
  title: string;
  workType: string;
  isPublic: boolean;
  description: string;
};

export type PeriodError = {
  id: string;
  title: string;
  label: string;
  value: string;
  message: string;
};

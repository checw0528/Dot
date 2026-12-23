export type WorkType = 'project' | 'portfolio' | 'activity';

export type DateRange = {
  startDate: string;
  endDate: string;
};

export type GrowthSummary = {
  postCount: number;
  latestDate: string;
};

export type MonthlyCount = {
  month: string;
  count: number;
};

export type WorkTypeRatio = {
  workType: WorkType;
  percent: number;
};

export type PeriodStats = DateRange & {
  monthlyCounts: MonthlyCount[];
  workTypeRatios: WorkTypeRatio[];
};

export type Comparison = {
  id: string;
  name: string;
  before: PeriodStats;
  after: PeriodStats;
  growthCount: number;
  changeSummary: string;
};

export type TimelineEvent = {
  id: string;
  date: string;
  title: string;
  workType: WorkType;
  isPublic: boolean;
  description?: string;
};

export type RegisteredComparison = {
  id: string;
  name: string;
  title: string;
  period: DateRange;
};

export type ComparisonDetail = {
  name: string;
  title: string;
  before: DateRange & { postCount: number };
  after: DateRange & { postCount: number };
  changeSummary: string;
  workTypeRatios: WorkTypeRatio[];
};

export type PeriodError = {
  id: string;
  title: string;
  label: string;
  value: string;
  messages: string[];
};

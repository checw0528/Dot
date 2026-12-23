import type {
  Comparison,
  ComparisonDetail,
  DateRange,
  GrowthSummary,
  PeriodError,
  RegisteredComparison,
  TimelineEvent,
} from './types';

// TODO: 데이터를 연결하면 이 파일을 지우고 queries.ts의 조회 함수로 바꾼다.
export const MOCK_GROWTH_SUMMARY: GrowthSummary = { postCount: 38, latestDate: '2026.12.01' };

export const MOCK_COMPARISON_COUNT = 3;

export const MOCK_COMPARISON: Comparison = {
  id: 'comparison-1',
  name: '비교 1',
  before: {
    startDate: '2025.03.01',
    endDate: '2025.07.31',
    monthlyCounts: [
      { month: '2025.03', count: 1 },
      { month: '2025.04', count: 2 },
      { month: '2025.05', count: 1 },
      { month: '2025.06', count: 2 },
      { month: '2025.07', count: 1 },
    ],
    workTypeRatios: [
      { workType: 'project', percent: 40 },
      { workType: 'portfolio', percent: 35 },
      { workType: 'activity', percent: 25 },
    ],
  },
  after: {
    startDate: '2025.08.01',
    endDate: '2025.12.31',
    monthlyCounts: [
      { month: '2025.08', count: 2 },
      { month: '2025.09', count: 3 },
      { month: '2025.10', count: 2 },
      { month: '2025.11', count: 3 },
      { month: '2025.12', count: 4 },
    ],
    workTypeRatios: [
      { workType: 'project', percent: 45 },
      { workType: 'portfolio', percent: 30 },
      { workType: 'activity', percent: 25 },
    ],
  },
  growthCount: 2,
  changeSummary:
    '카드당 정보 항목을 7개에서 4개로 줄이고 12컬럼 그리드를 적용해 탐색 속도를 개선했어요.',
};

export const MOCK_TIMELINE_EVENTS: TimelineEvent[] = [
  {
    id: 'event-1',
    date: '2026.07.28',
    title: '리서치 및 문제 정의',
    workType: 'project',
    isPublic: true,
  },
  {
    id: 'event-2',
    date: '2026.08.15',
    title: '디자인 시스템 구축',
    workType: 'activity',
    isPublic: true,
  },
  {
    id: 'event-3',
    date: '2026.09.28',
    title: '피드 갤러리 개편',
    workType: 'project',
    isPublic: true,
  },
  {
    id: 'event-4',
    date: '2026.10.12',
    title: '모바일 웹앱 UI 리서치',
    workType: 'activity',
    isPublic: false,
  },
  {
    id: 'event-5',
    date: '2026.11.20',
    title: 'UX/UI 해커톤 수상',
    workType: 'portfolio',
    isPublic: true,
    description: 'UX/UI 해커톤 최우수상 수상',
  },
  {
    id: 'event-6',
    date: '2026.12.07',
    title: '인턴십 포폴 점검',
    workType: 'portfolio',
    isPublic: true,
  },
];

export const MOCK_CALENDAR_MONTH = '2026.10';

export const MOCK_SELECTED_PERIOD: DateRange = { startDate: '2026.10.01', endDate: '2026.10.19' };

// Before & After 안내 및 관리 화면
export const MOCK_REGISTERED_COMPARISONS: RegisteredComparison[] = [
  {
    id: 'comparison-1',
    name: '비교 1',
    title: 'UX 개선의 도입 전후',
    period: { startDate: '2025.03.01', endDate: '2026.03.31' },
  },
  {
    id: 'comparison-2',
    name: '비교 2',
    title: '디자인 시스템 구축기',
    period: { startDate: '2025.06.01', endDate: '2026.05.31' },
  },
  {
    id: 'comparison-3',
    name: '비교 3',
    title: '포트폴리오 리뉴얼',
    period: { startDate: '2025.09.01', endDate: '2026.08.31' },
  },
];

export const MOCK_COMPARISON_DETAIL: ComparisonDetail = {
  name: '비교 1',
  title: 'UX 개선의 도입 전후',
  before: { startDate: '2025.03.01', endDate: '2025.03.31', postCount: 1 },
  after: { startDate: '2026.03.01', endDate: '2026.03.31', postCount: 5 },
  changeSummary:
    '메인 페이지 이탈률과 작업물 등록 동선을 개선하기 위해 12컬럼 그리드를 적용하고 카드 내 정보 밀도를 낮췄어요.',
  workTypeRatios: [
    { workType: 'project', percent: 50 },
    { workType: 'activity', percent: 30 },
    { workType: 'portfolio', percent: 20 },
  ],
};

export const MOCK_PERIOD_ERRORS: PeriodError[] = [
  {
    id: 'overlap',
    title: '비교 기간 설정',
    label: '기간 겹침 오류',
    value: '2026.04.01 ~ 2026.06.30',
    messages: [
      '예시: Before: 2026.04.01 ~ 2026.06.30 / After: 2026.05.01 ~ 2026.07.31',
      'Before 기간과 After 기간은 서로 겹칠 수 없습니다. 날짜를 확인해 주세요.',
    ],
  },
  {
    id: 'too-long',
    title: '비교 기간 설정',
    label: '12개월 초과 (18개월)',
    value: '2025.01.01 ~ 2026.06.30',
    messages: ['비교 기간은 최대 12개월(1년)까지만 설정할 수 있어요.'],
  },
  {
    id: 'wrong-order',
    title: '기간 순서 오류',
    label: '기간 순서 오류',
    value: 'Before 종료 2026.06.30 > After 시작 2026.05.01',
    messages: [
      'Before 종료일은 After 시작일 이전 날짜여야 해요. 날짜를 확인하고 다시 시도해 주세요.',
    ],
  },
  {
    id: 'future-date',
    title: '미래 날짜 선택 오류',
    label: '미래 날짜 선택 불가',
    value: 'After 종료: 2026.12.25 > 오늘: 2026.12.14 (오늘)',
    messages: ['After 종료일은 오늘(현재 시간 기준) 이후 날짜로 설정할 수 없어요.'],
  },
];

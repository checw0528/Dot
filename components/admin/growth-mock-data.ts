import type { GrowthSnapshotData, Milestone } from './types';

// 퍼블리싱용 가짜 데이터. 기능을 연결하면 지운다
export const MOCK_BEFORE: GrowthSnapshotData = {
  label: 'BEFORE · 2025.03 기준일',
  badge: '기준 시점',
  monthlyCounts: [
    { month: '2024.11', count: 1 },
    { month: '2024.12', count: 2 },
    { month: '2025.01', count: 1 },
    { month: '2025.02', count: 2 },
    { month: '2025.03', count: 1 },
  ],
  shares: [
    { label: '프로젝트', percent: 40 },
    { label: '포트폴리오', percent: 35 },
    { label: '취업 준비·회고', percent: 25 },
  ],
  shareCaption: '작업 비중 기준 비율',
};

export const MOCK_AFTER: GrowthSnapshotData = {
  label: 'AFTER · 2026.12 기준일',
  badge: '성장 지표 (+2건)',
  monthlyCounts: [
    { month: '2026.08', count: 2 },
    { month: '2026.09', count: 3 },
    { month: '2026.10', count: 2 },
    { month: '2026.11', count: 3 },
    { month: '2026.12', count: 4 },
  ],
  shares: [
    { label: '프로젝트', percent: 45 },
    { label: '포트폴리오', percent: 30 },
    { label: '취업 준비·회고', percent: 25 },
  ],
  shareCaption: '카테고리 기준 비율',
};

export const MOCK_MILESTONES: Milestone[] = [
  {
    id: 'milestone-1',
    date: '2026.07.28',
    tag: '리서치',
    title: '리서치 및 문제 정의',
    description: '분류: 리서치',
    tooltip: '사용자 리서치와 문제 정의 정리',
  },
  {
    id: 'milestone-2',
    date: '2026.08.15',
    tag: '아키텍처',
    title: '디자인 시스템 구축',
    description: '공개 · 게시글',
    tooltip: '디자인 시스템 토큰 정리',
  },
  {
    id: 'milestone-3',
    date: '2026.09.28',
    tag: '프로젝트',
    title: '피드 갤러리 개편',
    description: '공개 · 프로젝트',
    tooltip: '피드 갤러리 카드 개편',
  },
  {
    id: 'milestone-4',
    date: '2026.10.12',
    tag: '리서치',
    title: '모바일 웹앱 UI 리서치',
    description: '비공개 · 리서치',
    tooltip: '모바일 웹앱 UI 사례 조사',
  },
  {
    id: 'milestone-5',
    date: '2026.11.20',
    tag: '포트폴리오',
    title: 'UX/UI 해커톤 수상',
    description: '공개 · 활동 이력',
    tooltip: 'UX/UI 해커톤 최우수상 수상',
  },
  {
    id: 'milestone-6',
    date: '2026.12.07',
    tag: '포트폴리오',
    title: '인턴십 포폴 점검',
    description: '공개 · 포트폴리오',
    tooltip: '인턴십 지원용 포트폴리오 점검',
  },
];

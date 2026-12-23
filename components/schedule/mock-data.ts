import type { Schedule } from './types';

// 관리자 회원 상세 화면에서만 쓰는 가짜 데이터. 관리자 기능을 연결하면 지운다
export const MOCK_TODAY = '2026-12-16';

export const MOCK_SCHEDULES: Schedule[] = [
  {
    id: 1,
    title: '토스 프로덕트 디자이너 서류마감',
    date: '2026-12-16',
    type: 'other',
    memo: '이력서와 포트폴리오 PDF 제출',
    isCompleted: false,
  },
  {
    id: 2,
    title: '29CM UI/UX 인턴십 과제 제출',
    date: '2026-12-17',
    type: 'contest',
    memo: '최종 발표 자료 PDF 및 시연 영상 링크 업로드 마감',
    isCompleted: false,
  },
  {
    id: 3,
    title: '네이버 파이낸셜 1차 면접',
    date: '2026-12-19',
    type: 'interview',
    memo: '포트폴리오 발표 10분, 질의응답 20분',
    isCompleted: false,
  },
];

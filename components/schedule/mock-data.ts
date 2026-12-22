import type { Schedule } from './types';

// 퍼블리싱용 가짜 데이터. 기능을 연결하면 지운다
export const MOCK_TODAY = '2026-12-16';

export const MOCK_SCHEDULES: Schedule[] = [
  {
    id: 'schedule-1',
    title: '토스 프로덕트 디자이너 서류마감',
    date: '2026-12-16',
    type: '기타',
    memo: '이력서와 포트폴리오 PDF 제출',
    isDone: false,
    notice: '',
    noticeTime: '방금',
  },
  {
    id: 'schedule-2',
    title: '29CM UI/UX 인턴십 과제 제출',
    date: '2026-12-17',
    type: '공모전',
    memo: '최종 발표 자료 PDF 및 시연 영상 링크 업로드 마감',
    isDone: false,
    notice: '마감이 1일 남았어요!',
    noticeTime: '오늘 오전 09:00',
  },
  {
    id: 'schedule-3',
    title: '네이버 파이낸셜 1차 면접',
    date: '2026-12-19',
    type: '면접',
    memo: '포트폴리오 발표 10분, 질의응답 20분',
    isDone: false,
    notice: '일정까지 3일 남았어요.',
    noticeTime: '1시간 전',
  },
];

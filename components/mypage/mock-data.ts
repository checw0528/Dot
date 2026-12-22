import type { LikedPost, MyComment, Profile, UploadStatus } from './types';

// 퍼블리싱용 가짜 데이터. 기능을 연결하면 지운다
export const MOCK_PROFILE: Profile = {
  name: '김서연',
  nickname: 'seoyeon_ux',
  email: 'seoyeon.ux@university.ac.kr',
  bio: '사용자 문제를 구조화하고 검증하는 과정을 기록해요.',
  school: '한국대학교',
  major: '시각디자인',
  grade: '4학년',
  field: '디자인',
  job: 'UX/UI 디자이너',
};

export const MOCK_LIKED_POSTS: LikedPost[] = ['1', '2', '3', '4', '5', '6'].map((id) => ({
  id,
  authorNickname: 'dongmin_ux',
}));

export const MOCK_COMMENTS: MyComment[] = [
  {
    id: 'comment-1',
    content: '채팅 상단 상태 바 단계 구분이 직관적이라 거래 흐름이 한눈에 들어오네요!',
    postTitle: '캠퍼스 중고거래 UX',
    createdAt: '2026.12.08',
  },
  {
    id: 'comment-2',
    content: '토큰 네이밍 규칙 정리해 주셔서 핸드오프할 때 큰 도움이 되었어요.',
    postTitle: '디자인 시스템 토큰',
    createdAt: '2026.12.05',
  },
  {
    id: 'comment-3',
    content: '명암비 4.5:1 기준 체크리스트 표가 실무 검수에 바로 쓰기 좋네요.',
    postTitle: '접근성 명암비 검수',
    createdAt: '2026.12.02',
  },
  {
    id: 'comment-4',
    content: '모션 감속 곡선 수치가 정리되어 있어 프로토타입 구현이 깔끔합니다.',
    postTitle: '모션 인터랙션 스터디',
    createdAt: '2026.11.29',
  },
];

export const MOCK_BANNER_UPLOADING: UploadStatus = {
  state: 'uploading',
  fileName: 'hero_banner_v2.png',
  percent: 65,
  description: '업로드 중... (1.8MB / 2.8MB)',
};

export const MOCK_AVATAR_UPLOAD_ERROR: UploadStatus = {
  state: 'error',
  fileName: 'avatar_raw_4k.jpg',
  message: '파일 크기는 최대 10MB 이하만 업로드할 수 있어요.',
};

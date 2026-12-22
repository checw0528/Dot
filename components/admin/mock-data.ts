import type { AdminComment, AdminPost, AdminUser, SearchResult, Tool } from './types';

// 퍼블리싱용 가짜 데이터. 기능을 연결하면 지운다
export const MOCK_USERS: AdminUser[] = [
  {
    id: 'user-1',
    name: '하니',
    email: 'hani@dot.kr',
    role: '관리자',
    status: '정상',
    isMe: true,
    joinedAt: '2026.10.01',
  },
  {
    id: 'user-2',
    name: '김서연',
    email: 'seoyeon.kim@example.kr',
    role: '회원',
    status: '정지',
    suspensionPeriod: '7일',
    joinedAt: '2026.11.04',
  },
  {
    id: 'user-3',
    name: '박민준',
    email: 'minjun@university.ac.kr',
    role: '회원',
    status: '정상',
    joinedAt: '2026.11.18',
  },
  {
    id: 'user-4',
    name: '이지수',
    email: 'jisu.lee@example.kr',
    role: '회원',
    status: '정상',
    joinedAt: '2026.12.01',
  },
  {
    id: 'user-5',
    name: '탈퇴한 사용자',
    email: '개인정보 삭제됨',
    role: '회원',
    status: '탈퇴',
    joinedAt: '2026.09.12',
  },
];

export const MOCK_POSTS: AdminPost[] = [
  {
    id: '1',
    title: '캠퍼스 예술제 공식 포스터 & 굿즈 패키지',
    authorName: '하니',
    category: '시각/편집 · 포트폴리오',
    status: '공개',
    createdAt: '2026.12.08',
  },
  {
    id: '2',
    title: '모바일 금융 앱 리디자인 케이스 스터디',
    authorName: '김서연 (정지됨)',
    category: '웹 디자인 · 프로젝트',
    status: '공개',
    createdAt: '2026.12.10',
  },
  {
    id: '3',
    title: '졸업전시 인터랙티브 웹 프로토타입',
    authorName: '박민준',
    category: 'IT · 프로젝트',
    status: '비공개',
    createdAt: '2026.12.11',
  },
  {
    id: '4',
    title: '2026 디자인 챌린지 공모전 작업 메모',
    authorName: '이지수',
    category: '영상/모션그래픽 · 대외활동',
    status: '임시저장',
    createdAt: '2026.12.13',
  },
];

export const MOCK_COMMENTS: AdminComment[] = [
  {
    id: 'comment-1',
    content: '색감 조합이랑 타이포 배치가 진짜 깔끔해요! 목업 퀄리티도 좋네요.',
    kind: '댓글',
    authorName: '박민준',
    postTitle: '캠퍼스 예술제 공식 포스터',
    createdAt: '2시간 전',
  },
  {
    id: 'comment-2',
    content: '작업 과정까지 한눈에 볼 수 있어서 참고하기 좋아요 (수정됨)',
    kind: '댓글',
    authorName: '이지수',
    postTitle: '캠퍼스 예술제 공식 포스터',
    createdAt: '1시간 전',
  },
  {
    id: 'comment-3',
    content: '저도 인쇄용 텍스트 브러시 정보 궁금해요!',
    kind: '답글',
    authorName: '윤아린',
    postTitle: '캠퍼스 예술제 공식 포스터',
    createdAt: '25분 전',
  },
  {
    id: 'comment-4',
    content: '레이아웃 전환 흐름이 자연스럽네요.',
    kind: '댓글',
    authorName: '탈퇴한 사용자',
    postTitle: '모바일 금융 앱 리디자인',
    createdAt: '2026.12.11',
  },
];

export const MOCK_SEARCH_QUERY = '박민호';

export const MOCK_SEARCH_RESULT: SearchResult = {
  users: [
    {
      id: 'user-6',
      name: '박민호',
      email: 'minho.park@example.kr',
      joinedAt: '2026.09.11',
      postCount: 2,
    },
  ],
  posts: [
    {
      id: '5',
      title: '광고성 외부 링크 모음',
      authorName: '박민호',
      category: '웹 디자인 · 프로젝트',
      status: '비공개',
      createdAt: '2026.12.06',
    },
    {
      id: '6',
      title: '대학생 포트폴리오 참고 링크 정리',
      authorName: '박민호',
      category: 'IT · 프로젝트',
      status: '공개',
      createdAt: '2026.11.20',
    },
  ],
  comments: [
    {
      id: 'comment-5',
      content: '무단 도용 의심 사이트 홍보 댓글입니다. 확인 부탁드려요.',
      kind: '댓글',
      authorName: '박민호',
      postTitle: '캠퍼스 셔틀 실시간 혼잡도 UX 개선',
      createdAt: '2026.12.08',
    },
    {
      id: 'comment-6',
      content: '좋은 레퍼런스 감사합니다! 저도 참고해 볼게요.',
      kind: '댓글',
      authorName: '박민호',
      postTitle: '실시간 스터디 매칭 서비스 UX 설계',
      createdAt: '2026.12.04',
    },
    {
      id: 'comment-7',
      content: '링크가 열리지 않는데 다시 확인 부탁드려요.',
      kind: '댓글',
      authorName: '박민호',
      postTitle: '디자인 시스템 토큰 자동화 구축기',
      createdAt: '2026.11.29',
    },
  ],
};

export const MOCK_CATEGORIES = ['시각/편집', '영상/모션그래픽', '웹 디자인', '건축/인테리어', 'IT'];

export const MOCK_POST_TYPES = ['포트폴리오', '프로젝트', '대외활동'];

const TOOL_NAMES_BY_FIELDS: [string[], string[]][] = [
  [
    ['시각/편집', '웹 디자인'],
    ['Photoshop', 'Illustrator'],
  ],
  [['시각/편집'], ['InDesign', 'Lightroom', 'Procreate']],
  [['시각/편집', '웹 디자인'], ['Figma']],
  [
    ['영상/모션그래픽'],
    ['Premiere Pro', 'After Effects', 'Final Cut Pro', 'DaVinci Resolve', 'Cinema 4D', 'Blender'],
  ],
  [['웹 디자인'], ['HTML/CSS', 'JavaScript', 'Framer']],
  [['건축/인테리어'], ['AutoCAD', 'SketchUp', 'Rhino', 'Revit', '3ds Max', 'Lumion']],
  [['IT'], ['VS Code', 'GitHub', 'React', 'Python', 'Java', 'Docker']],
];

export const MOCK_TOOLS: Tool[] = TOOL_NAMES_BY_FIELDS.flatMap(([fields, names]) =>
  names.map((name) => ({ id: name, name, fields })),
);

import type { Category, Deadline } from './types';

// TODO: 데이터를 연결하면 이 파일을 지우고 queries.ts의 조회 함수로 바꾼다.
// 순서대로 앞(가운데)에서 시작해 시계방향으로 놓인다.
export const MOCK_CATEGORIES: Category[] = [
  { slug: 'all', name: 'ALL', postCount: 1 },
  { slug: 'visual-editing', name: '시각/편집', postCount: 1 },
  { slug: 'web-design', name: '웹디자인', postCount: 1 },
  { slug: 'it', name: 'IT', postCount: 1 },
  { slug: 'architecture', name: '건축/인테리어', postCount: 1 },
  { slug: 'motion-graphics', name: '영상/모션그래픽', postCount: 1 },
];

export const MOCK_DEADLINE: Deadline = { title: '지원 마감', daysLeft: 3 };

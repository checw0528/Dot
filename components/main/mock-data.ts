import type {
  Category,
  CategoryPost,
  CategorySlug,
  Deadline,
  SearchCategoryFilter,
  SearchResult,
} from './types';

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

// 카테고리 팝업: 포트폴리오 목록 (한 페이지 8개)
export const MOCK_CATEGORY_POSTS: CategoryPost[] = [
  { id: 'post-1', title: '예술제 공식 포스터', categorySlug: 'visual-editing', isLiked: false },
  { id: 'post-2', title: '로컬 카페 리브랜딩', categorySlug: 'visual-editing', isLiked: false },
  { id: 'post-3', title: '독립 출판 매거진', categorySlug: 'visual-editing', isLiked: false },
  { id: 'post-4', title: '전시 도록 타이포그래피', categorySlug: 'visual-editing', isLiked: false },
  { id: 'post-5', title: '친환경 패키지 디자인', categorySlug: 'visual-editing', isLiked: false },
  {
    id: 'post-6',
    title: '브랜드 아이덴티티 가이드',
    categorySlug: 'visual-editing',
    isLiked: false,
  },
  { id: 'post-7', title: '북커버 시리즈 3종', categorySlug: 'visual-editing', isLiked: false },
  { id: 'post-8', title: '인포그래픽 리포트', categorySlug: 'visual-editing', isLiked: false },
];

export const MOCK_TOTAL_PAGES = 4;

// 통합 검색 팝업: 카테고리 칩 이름은 목록 제목보다 짧게 쓴다.
export const SEARCH_CATEGORY_FILTERS: SearchCategoryFilter[] = [
  { slug: 'all', label: '전체' },
  { slug: 'visual-editing', label: '시각/편집' },
  { slug: 'motion-graphics', label: '영상/모션' },
  { slug: 'architecture', label: '건축/인테리어' },
  { slug: 'web-design', label: '웹디자인' },
  { slug: 'it', label: 'IT' },
];

export const MOCK_TOOLS_BY_CATEGORY: Record<Exclude<CategorySlug, 'all'>, string[]> = {
  'visual-editing': ['Photoshop', 'Illustrator', 'InDesign', 'Lightroom', 'Procreate', 'Figma'],
  'motion-graphics': [
    'Premiere Pro',
    'After Effects',
    'DaVinci Resolve',
    'Final Cut Pro',
    'Cinema 4D',
    'Blender',
  ],
  'web-design': ['Figma', 'Photoshop', 'Illustrator', 'ProtoPie', 'Framer', 'Webflow'],
  architecture: ['AutoCAD', 'SketchUp', 'Revit', 'Rhino', 'Lumion', 'Enscape'],
  it: ['VS Code', 'GitHub', 'React', 'Notion', 'IntelliJ IDEA', 'Postman'],
};

export const MOCK_RECENT_KEYWORDS = ['React', 'VS Code', 'Figma'];

export const MOCK_SEARCH_RESULTS: SearchResult[] = [
  {
    id: 'result-1',
    title: '캠퍼스 예술제 공식 포스터 & 굿즈 패키지',
    authorName: '하니',
    workType: '포트폴리오',
    toolNames: ['Ai', 'Ps'],
  },
  {
    id: 'result-2',
    title: '로컬 카페 브랜드 리브랜딩 및 패키지',
    authorName: '박지우',
    workType: '프로젝트',
    toolNames: ['Ai'],
  },
  {
    id: 'result-3',
    title: '전시 도록 타이포그래피 & 그리드 실험',
    authorName: '이서현',
    workType: '프로젝트',
    toolNames: ['Ps'],
  },
];

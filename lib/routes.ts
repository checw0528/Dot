// 닉네임은 한글도 쓸 수 있어 주소에 넣기 전에 인코딩합니다.
const nick = (nickname: string) => encodeURIComponent(nickname);

export const ROUTES = {
  home: '/',
  feed: '/feed',
  category: (slug: string) => `/category/${slug}`,

  post: (postId: string | number) => `/posts/${postId}`,
  postNew: '/posts/new',
  postDraft: (postId: string | number) => `/posts/new?draft=${postId}`,
  postEdit: (postId: string | number) => `/posts/${postId}/edit`,
  blog: (nickname: string) => `/users/${nick(nickname)}`,
  portfolio: (nickname: string, type?: string) =>
    `/users/${nick(nickname)}/portfolio${type ? `?type=${type}` : ''}`,

  login: '/login',
  signup: '/signup',
  forgotPassword: '/forgot-password',
  resetPassword: '/reset-password',
  authCallback: '/auth/callback',
  terms: '/terms',
  privacy: '/privacy',
  suspended: '/account/suspended',

  mypage: '/mypage',
  profile: '/mypage/profile',
  activity: (tab: 'posts' | 'likes' | 'comments' = 'posts') => `/mypage/activity?tab=${tab}`,
  password: '/mypage/password',
  withdraw: '/mypage/withdraw',
  growth: '/mypage/growth',
  schedule: '/mypage/schedule',

  admin: '/admin',
  adminSearch: '/admin/search',
  adminUsers: '/admin/users',
  adminUser: (userId: string) => `/admin/users/${userId}`,
  adminPosts: '/admin/posts',
  adminComments: '/admin/comments',
  adminCategories: '/admin/categories',

  image: (imageId: string) => `/api/images/${imageId}`,
  postImages: '/api/post-images',
  withdrawApi: '/api/account/withdraw',
} as const;

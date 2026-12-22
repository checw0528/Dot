// TODO: lib/routes.ts가 만들어지면 이 파일을 지우고 import { ROUTES } from '@/lib/routes'로 바꾼다
export const ROUTES = {
  feed: '/feed',
  category: '/category',
  postNew: '/posts/new',
  blog: (nickname: string) => `/users/${encodeURIComponent(nickname)}`,
  portfolio: (nickname: string) => `/users/${encodeURIComponent(nickname)}/portfolio`,
  login: '/login',
  signup: '/signup',
  forgotPassword: '/forgot-password',
  resetPassword: '/reset-password',
  mypage: '/mypage',
  growth: '/mypage/growth',
  admin: '/admin',
  adminSearch: '/admin/search',
} as const;

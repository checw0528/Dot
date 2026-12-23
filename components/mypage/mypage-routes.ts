// TODO: lib/routes.ts가 만들어지면 이 파일을 지우고 import { ROUTES } from '@/lib/routes'로 바꾼다
export const ROUTES = {
  feed: '/feed',
  login: '/login',
  withdrawn: '/login?withdrawn=true',
  withdrawApi: '/api/account/withdraw', // 담당: 채찬욱
  forgotPassword: '/forgot-password',
  post: (postId: string) => `/posts/${postId}`,
  blog: (nickname: string) => `/users/${encodeURIComponent(nickname)}`,
  mypage: '/mypage',
  profile: '/mypage/profile',
  password: '/mypage/password',
  withdraw: '/mypage/withdraw',
  growth: '/mypage/growth',
} as const;

// TODO: lib/routes.ts가 만들어지면 이 파일을 지우고 import { ROUTES } from '@/lib/routes'로 바꾼다
export const ROUTES = {
  feed: '/feed',
  login: '/login',
  signup: '/signup',
  forgotPassword: '/forgot-password',
  afterLogin: '/mypage', // TODO: 메인 피드가 합쳐지면 '/feed'로 바꾼다
} as const;

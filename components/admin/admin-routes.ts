// TODO: lib/routes.ts가 만들어지면 이 파일을 지우고 import { ROUTES } from '@/lib/routes'로 바꾼다
export const ROUTES = {
  home: '/',
  postEdit: (postId: number) => `/posts/${postId}/edit`,
  admin: '/admin',
  adminSearch: '/admin/search',
  adminUser: (userId: string) => `/admin/users/${userId}`,
  adminCategories: '/admin/categories',
} as const;

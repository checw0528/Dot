'use client';

import { createContext, useContext } from 'react';

import { useToast } from '@/components/common/useToast';

import type { ReactNode } from 'react';

type AdminToastProviderProps = {
  children: ReactNode;
};

const AdminToastContext = createContext<(message: string) => void>(() => {});

export const useAdminToast = () => useContext(AdminToastContext);

// 삭제한 줄이 표에서 사라져도 알림은 남아 있도록 화면 전체에서 띄운다
export function AdminToastProvider({ children }: AdminToastProviderProps) {
  const { toast, showToast } = useToast();

  return (
    <AdminToastContext value={showToast}>
      {children}
      {toast}
    </AdminToastContext>
  );
}

'use client';

import { usePathname, useRouter } from 'next/navigation';

import { ROUTES } from '@/lib/routes';

import { ConfirmDialog } from './ConfirmDialog';

type LoginGuideDialogProps = { description: string; onClose: () => void };

// 로그인하면 보던 화면으로 돌아옵니다.
export function LoginGuideDialog({ description, onClose }: LoginGuideDialogProps) {
  const router = useRouter();
  const pathname = usePathname();

  return (
    <ConfirmDialog
      title="로그인이 필요해요"
      description={description}
      confirmLabel="로그인하기"
      isDanger={false}
      onConfirm={() => router.push(`${ROUTES.login}?next=${encodeURIComponent(pathname)}`)}
      onClose={onClose}
    />
  );
}

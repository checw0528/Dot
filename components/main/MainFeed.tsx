import Link from 'next/link';

import { ROUTES } from '@/lib/routes';

import { CategoryShowcase } from './CategoryShowcase';
import { DeadlineBanner } from './DeadlineBanner';
import { LoginRequiredModal } from './LoginRequiredModal';

import type { Category, Deadline } from './types';

type MainFeedProps = {
  categories: Category[];
  deadline: Deadline | null;
  isLoggedIn?: boolean;
  isLoginModalOpen?: boolean;
};

export function MainFeed({
  categories,
  deadline,
  isLoggedIn = false,
  isLoginModalOpen = false,
}: MainFeedProps) {
  return (
    <main className="page flex w-full flex-1 flex-col overflow-x-clip">
      {/* 화면이 길면 남는 높이를 제목, 카드, 버튼 사이에 고르게 나눈다. */}
      <div className="flex flex-1 flex-col items-center justify-evenly pt-(--space-lg)">
        <div className="relative w-full pt-(--space-sm) pb-(--space-xs) text-center">
          <h1 className="type-display">Portfolio by Category</h1>
          <p className="type-body mt-(--space-sm)">
            다양한 분야의 포트폴리오를 카테고리별로 한눈에 탐색해 보세요
          </p>
          {isLoggedIn && deadline && <DeadlineBanner deadline={deadline} />}
        </div>

        <CategoryShowcase categories={categories} />

        <div className="mt-(--space-lg) xl:pt-(--space-md)">
          {isLoggedIn ? (
            <p className="flex h-15 items-center text-(length:--fs-h2) font-medium">WELCOMEEEE</p>
          ) : (
            <Link
              href={ROUTES.login}
              className="flex h-13 items-center rounded-full bg-(--bg-strong) px-(--space-xl) text-(length:--fs-h3) leading-7 font-medium text-(--text-inverse)"
            >
              Login...
            </Link>
          )}
        </div>
      </div>

      {isLoginModalOpen && <LoginRequiredModal />}
    </main>
  );
}

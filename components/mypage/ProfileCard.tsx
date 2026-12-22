import Link from 'next/link';
import { Cloud, Heart, LogOut, SquareArrowOutUpRight, Sun, UserCog } from 'lucide-react';

import { logout } from '@/components/auth/actions';

import { ROUTES } from './mypage-routes';

import type { Profile } from './types';

type ProfileCardProps = {
  profile: Profile;
};

const SMALL_BUTTON_CLASS =
  'flex h-9.5 cursor-pointer items-center justify-center rounded-(--radius-sm) border border-(--border-default) text-(length:--fs-body-sub) font-medium';

export function ProfileCard({ profile }: ProfileCardProps) {
  return (
    <section
      aria-label="내 프로필"
      className="border-(--border-default) max-xl:border-b max-xl:pb-(--space-md) xl:border-r"
    >
      <div className="relative h-28.5 bg-(--bg-strong) text-(--text-inverse)">
        <Cloud strokeWidth={1.2} className="absolute top-3 left-24 size-13 opacity-30" />
        <Heart strokeWidth={1.4} className="absolute top-12 left-48 size-9 opacity-30" />
        <Sun strokeWidth={1.2} className="absolute top-3 left-68 size-11 opacity-30" />
      </div>

      <div className="px-(--space-md)">
        <div className="relative -mt-10 flex h-20 items-end justify-between">
          <div className="size-20 rounded-(--radius-pill) border border-(--text-muted) bg-(--bg-sub)" />
          <Link
            href={`${ROUTES.profile}?tab=decorate`}
            scroll={false}
            className="py-(--space-xs) text-(length:--fs-caption) leading-4 font-medium text-(--point-purple-dark)"
          >
            프로필 꾸미기
          </Link>
        </div>

        <div className="mt-(--space-sm) flex flex-col gap-1">
          <p className="flex items-end gap-(--space-xs)">
            <span className="text-(length:--fs-h3) leading-7 font-bold">{profile.name}</span>
            <span className="pb-1 text-(length:--fs-caption) leading-4 font-medium text-(--text-sub)">
              @{profile.nickname}
            </span>
          </p>
          <p className="min-h-11 text-(length:--fs-body-sub) leading-5.5 text-(--text-sub)">
            {profile.bio}
          </p>
        </div>

        <dl className="mt-(--space-sm) grid grid-cols-2 gap-(--space-sm) border-t border-(--border-default) pt-(--space-xs)">
          <div className="flex flex-col gap-1">
            <dt className="text-(length:--fs-caption) leading-4 font-medium">전공, 학년</dt>
            <dd className="text-(length:--fs-body-sub) leading-5.5 text-(--text-sub)">
              {profile.major}, {profile.grade}
            </dd>
          </div>
          <div className="flex flex-col gap-1">
            <dt className="text-(length:--fs-caption) leading-4 font-medium">희망직무</dt>
            <dd className="text-(length:--fs-body-sub) leading-5.5 text-(--text-sub)">
              {profile.job}
            </dd>
          </div>
        </dl>

        <Link
          href={ROUTES.blog(profile.nickname)}
          className="mt-9 flex h-12.5 items-center justify-center gap-1 rounded-(--radius-sm) bg-(--point-purple) text-(length:--fs-body-sub) leading-5.5 font-medium text-(--text-inverse)"
        >
          <SquareArrowOutUpRight className="size-4" />내 개인블로그 보기
        </Link>
        <div className="mt-9 grid grid-cols-2 gap-2.5">
          <Link href={ROUTES.profile} scroll={false} className={SMALL_BUTTON_CLASS}>
            <UserCog className="size-4" />
            계정설정
          </Link>
          <form action={logout}>
            <button type="submit" className={`${SMALL_BUTTON_CLASS} w-full`}>
              <LogOut className="size-4" />
              로그아웃
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}

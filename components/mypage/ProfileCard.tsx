import Link from 'next/link';
import { History, LogOut, SquareArrowOutUpRight, UserCog } from 'lucide-react';

import { logout } from '@/components/auth/actions';
import { ProfileImage } from '@/components/common/ProfileImage';
import { ROUTES } from '@/lib/routes';

import { ProfileBanner } from './ProfileBanner';

import type { Profile } from './types';

type ProfileCardProps = {
  profile: Profile;
};

const SMALL_BUTTON_CLASS =
  'flex gap-1 h-9.5 cursor-pointer items-center justify-center rounded-(--radius-sm) border border-(--border-default) text-(length:--fs-body-sub) font-medium';

export function ProfileCard({ profile }: ProfileCardProps) {
  const grade = profile.gradeStatus.replace(' 재학', ''); // '4학년 재학' → '4학년'

  return (
    <section
      aria-label="내 프로필"
      className="border-(--border-default) max-xl:border-b max-xl:pb-(--space-md) xl:border-r"
    >
      <ProfileBanner
        imageUrl={profile.bannerUrl}
        iconId={profile.bannerIcon}
        hasPattern
        className="h-28.5"
      />

      <div className="px-(--space-md)">
        <div className="relative -mt-10 flex h-20 items-end justify-between">
          <div className="relative size-20 overflow-hidden rounded-(--radius-pill) border border-(--text-muted) bg-(--bg-sub)">
            <ProfileImage src={profile.avatarUrl} sizes="80px" />
          </div>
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
            <span className="text-(length:--fs-h3) leading-7 font-bold">{profile.nickname}</span>
          </p>
          <p className="min-h-11 wrap-anywhere text-(length:--fs-body-sub) leading-5.5 text-(--text-sub)">
            {profile.bio || '프로필 설정에서 한줄 소개를 적어 보세요.'}
          </p>
        </div>

        <dl className="mt-(--space-sm) grid grid-cols-2 gap-(--space-sm) border-t border-(--border-default) pt-(--space-xs)">
          <div className="flex min-w-0 flex-col gap-1">
            <dt className="text-(length:--fs-caption) leading-4 font-medium">전공, 학년</dt>
            <dd className="wrap-anywhere text-(length:--fs-body-sub) leading-5.5 text-(--text-sub)">
              {[profile.major, grade].filter(Boolean).join(', ') || '-'}
            </dd>
          </div>
          <div className="flex min-w-0 flex-col gap-1">
            <dt className="text-(length:--fs-caption) leading-4 font-medium">희망직무</dt>
            <dd className="wrap-anywhere text-(length:--fs-body-sub) leading-5.5 text-(--text-sub)">
              {profile.job || '-'}
            </dd>
          </div>
        </dl>

        <Link
          href={ROUTES.blog(profile.nickname)}
          className="mt-9 flex h-12.5 items-center justify-center gap-1 rounded-(--radius-sm) bg-(--point-purple) text-(length:--fs-body-sub) leading-5.5 font-medium text-(--text-inverse)"
        >
          <SquareArrowOutUpRight className="size-4" />내 개인블로그 보기
        </Link>
        <div className="mt-6 grid grid-cols-2 gap-2.5">
          <Link href={ROUTES.activity()} className={`${SMALL_BUTTON_CLASS} col-span-2`}>
            <History className="size-4" />내 활동 내역
          </Link>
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

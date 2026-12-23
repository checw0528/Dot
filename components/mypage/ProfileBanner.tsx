import { clsx } from 'clsx';
import { Cloud, Heart, Sun } from 'lucide-react';

import { ProfileImage } from '@/components/common/ProfileImage';

import { BANNER_ICONS } from './banner-icons';

import type { BannerIconId } from './schemas';

type ProfileBannerProps = {
  imageUrl: string | null;
  iconId: BannerIconId;
  hasPattern?: boolean; // 사진과 아이콘이 모두 없을 때 기본 무늬를 보여줄지
  className?: string;
};

export function ProfileBanner({
  imageUrl,
  iconId,
  hasPattern = false,
  className,
}: ProfileBannerProps) {
  const icon = iconId === 'none' ? undefined : BANNER_ICONS.find(({ id }) => id === iconId);

  return (
    <div
      className={clsx('relative overflow-hidden bg-(--bg-strong) text-(--text-inverse)', className)}
    >
      {hasPattern && !imageUrl && !icon && (
        <>
          <Cloud strokeWidth={1.2} className="absolute top-3 left-24 size-13 opacity-30" />
          <Heart strokeWidth={1.4} className="absolute top-12 left-48 size-9 opacity-30" />
          <Sun strokeWidth={1.2} className="absolute top-3 left-68 size-11 opacity-30" />
        </>
      )}
      <ProfileImage src={imageUrl} sizes="(max-width: 1280px) 100vw, 400px" />
      {icon && (
        <span className="absolute top-3 right-3 flex size-9 items-center justify-center rounded-(--radius-pill) bg-(--bg-default) text-(--text-default)">
          <icon.Icon className="size-4.5" />
        </span>
      )}
    </div>
  );
}

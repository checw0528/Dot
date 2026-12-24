import { ProfileImage } from '@/components/common/ProfileImage';

import { BANNER_ICONS } from './banner-icons';
import { PanelHeader } from './PanelHeader';
import { ProfileBanner } from './ProfileBanner';
import { UploadCard } from './UploadCard';

import type { BannerIconId } from './schemas';
import type { ProfileInfo } from './types';
import type { ProfileImageField } from './useProfileImage';

type DecoratePanelProps = {
  profile: ProfileInfo;
  avatar: ProfileImageField;
  banner: ProfileImageField;
  bannerIcon: BannerIconId;
  isSaving: boolean;
  onIconSelect: (id: BannerIconId) => void;
};

export function DecoratePanel({
  profile,
  avatar,
  banner,
  bannerIcon,
  isSaving,
  onIconSelect,
}: DecoratePanelProps) {
  return (
    <div className="flex flex-col gap-(--space-sm) text-(length:--fs-body-sub)">
      <PanelHeader
        title="프로필 꾸미기"
        description="배경사진과 프로필 사진을 업로드하고, 배경 위에 띄울 아이콘을 선택해 보세요."
      />

      <div className="grid divide-(--border-default) max-lg:divide-y lg:grid-cols-2 lg:divide-x">
        <UploadCard title="배경사진" shape="banner" image={banner} isSaving={isSaving} />
        <UploadCard title="프로필 사진" shape="avatar" image={avatar} isSaving={isSaving} />
      </div>

      <div className="flex flex-col gap-(--space-xs)">
        <p className="leading-5 font-bold">배경 아이콘 선택</p>
        <div className="grid grid-cols-4 gap-1 text-(length:--fs-caption) leading-4 font-medium lg:grid-cols-8">
          {BANNER_ICONS.map(({ id, label, Icon }) => (
            <button
              key={id}
              type="button"
              aria-pressed={id === bannerIcon}
              onClick={() => onIconSelect(id)}
              className="flex h-14.5 cursor-pointer flex-col items-center justify-center gap-1 rounded-lg border border-(--border-default) text-(--text-sub) aria-pressed:border-2 aria-pressed:border-(--point-purple-dark) aria-pressed:text-(--text-default)"
            >
              <Icon className="size-4.5" />
              {label}
            </button>
          ))}
        </div>
        <p className="mt-(--space-xs) leading-5 text-(--text-sub)">
          선택한 아이콘이 배경사진 위에 표시돼요
        </p>
      </div>

      <div className="border-t border-(--border-default)">
        <p className="py-3 leading-4.5 font-bold">미리보기</p>
        <div className="overflow-hidden rounded-lg border border-(--border-default)">
          <ProfileBanner imageUrl={banner.url} iconId={bannerIcon} className="h-28" />
          <div className="flex flex-col gap-1 px-(--space-md) pb-(--space-md)">
            <div className="relative -mt-10 size-16 overflow-hidden rounded-(--radius-pill) bg-(--point-purple)">
              <ProfileImage src={avatar.url} sizes="64px" />
            </div>
            <p className="flex items-end gap-1 pt-(--space-xs)">
              <span className="text-(length:--fs-body) leading-6 font-bold">
                {profile.nickname}
              </span>
            </p>
            <p className="leading-5 text-(--text-sub)">{profile.bio}</p>
          </div>
        </div>
      </div>
    </div>
  );
}

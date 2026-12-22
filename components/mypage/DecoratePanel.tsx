'use client';

import { useState } from 'react';
import { Ban, Code, Heart, Leaf, Lightbulb, Palette, Sparkles, Star } from 'lucide-react';

import { PanelHeader } from './PanelHeader';
import { UploadCard } from './UploadCard';

import type { Profile, UploadStatus } from './types';

type DecoratePanelProps = {
  profile: Profile;
  bannerUpload?: UploadStatus;
  avatarUpload?: UploadStatus;
};

const BANNER_ICONS = [
  { label: '나뭇잎', Icon: Leaf },
  { label: '반짝임', Icon: Sparkles },
  { label: '팔레트', Icon: Palette },
  { label: '코드', Icon: Code },
  { label: '아이디어', Icon: Lightbulb },
  { label: '하트', Icon: Heart },
  { label: '별', Icon: Star },
  { label: '없음', Icon: Ban },
];

export function DecoratePanel({ profile, bannerUpload, avatarUpload }: DecoratePanelProps) {
  const [selectedLabel, setSelectedLabel] = useState('나뭇잎');
  const selectedIcon = BANNER_ICONS.find(
    ({ label }) => label === selectedLabel && label !== '없음',
  );

  return (
    <div className="flex flex-col gap-(--space-sm) text-(length:--fs-body-sub)">
      <PanelHeader
        title="프로필 꾸미기"
        description="배경사진과 프로필 사진을 업로드하고, 배경 위에 띄울 아이콘을 선택해 보세요."
      />

      <div className="grid divide-(--border-default) max-lg:divide-y lg:grid-cols-2 lg:divide-x">
        <UploadCard title="배경사진" shape="banner" status={bannerUpload} />
        <UploadCard title="프로필 사진" shape="avatar" status={avatarUpload} />
      </div>

      <div className="flex flex-col gap-(--space-xs)">
        <p className="leading-5 font-bold">배경 아이콘 선택</p>
        <div className="grid grid-cols-4 gap-1 text-(length:--fs-caption) leading-4 font-medium lg:grid-cols-8">
          {BANNER_ICONS.map(({ label, Icon }) => (
            <button
              key={label}
              type="button"
              aria-pressed={label === selectedLabel}
              onClick={() => setSelectedLabel(label)}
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
          <div className="flex h-28 justify-end bg-(--bg-strong) p-3">
            {selectedIcon && (
              <span className="flex size-9 items-center justify-center rounded-(--radius-pill) bg-(--bg-default)">
                <selectedIcon.Icon className="size-4.5" />
              </span>
            )}
          </div>
          <div className="flex flex-col gap-1 px-(--space-md) pb-(--space-md)">
            <div className="-mt-10 size-16 rounded-(--radius-pill) bg-(--point-purple)" />
            <p className="flex items-end gap-1 pt-(--space-xs)">
              <span className="text-(length:--fs-body) leading-6 font-bold">{profile.name}</span>
              <span className="pb-0.5 text-(length:--fs-caption) leading-4 font-medium text-(--text-sub)">
                @{profile.nickname}
              </span>
            </p>
            <p className="leading-5 text-(--text-sub)">{profile.bio}</p>
          </div>
        </div>
      </div>
    </div>
  );
}

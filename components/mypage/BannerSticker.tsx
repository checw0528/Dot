import { useId } from 'react';

import type { LucideIcon } from 'lucide-react';

type BannerStickerProps = {
  Icon: LucideIcon;
};

// 배경사진 위에 붙이는 그라디언트 아이콘. 비슷한 색의 사진에 묻히지 않게 옅은 그림자를 준다
export function BannerSticker({ Icon }: BannerStickerProps) {
  const gradientId = useId(); // 마이페이지와 미리보기에 동시에 그려져도 겹치지 않게 한다

  return (
    <Icon
      strokeWidth={2.2}
      stroke={`url(#${gradientId})`}
      className="absolute right-5 bottom-5 size-18 overflow-visible drop-shadow-[0_1px_3px_rgb(0_0_0/0.35)]"
    >
      <defs>
        <linearGradient
          id={gradientId}
          gradientUnits="userSpaceOnUse"
          x1="2"
          y1="2"
          x2="22"
          y2="22"
        >
          <stop offset="0" stopColor="#5b8cff" />
          <stop offset="0.3" stopColor="#9b6bff" />
          <stop offset="0.58" stopColor="#ff6fb5" />
          <stop offset="0.88" stopColor="#ffc93c" />
        </linearGradient>
      </defs>
    </Icon>
  );
}

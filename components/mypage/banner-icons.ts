import { Ban, Code, Heart, Leaf, Lightbulb, Palette, Sparkles, Star } from 'lucide-react';

import type { LucideIcon } from 'lucide-react';
import type { BannerIconId } from './schemas';

export const BANNER_ICONS: { id: BannerIconId; label: string; Icon: LucideIcon }[] = [
  { id: 'leaf', label: '나뭇잎', Icon: Leaf },
  { id: 'sparkle', label: '반짝임', Icon: Sparkles },
  { id: 'palette', label: '팔레트', Icon: Palette },
  { id: 'code', label: '코드', Icon: Code },
  { id: 'idea', label: '아이디어', Icon: Lightbulb },
  { id: 'heart', label: '하트', Icon: Heart },
  { id: 'star', label: '별', Icon: Star },
  { id: 'none', label: '없음', Icon: Ban },
];

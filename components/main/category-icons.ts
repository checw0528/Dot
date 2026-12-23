import { Building2, Clapperboard, Laptop, LayoutGrid, Palette, PanelsTopLeft } from 'lucide-react';

import type { LucideIcon } from 'lucide-react';
import type { CategorySlug } from './types';

// DB에 새 카테고리가 생겨 아이콘이 없으면 쓰는 쪽에서 LayoutGrid를 보여준다.
export const CATEGORY_ICONS: Partial<Record<CategorySlug, LucideIcon>> = {
  all: LayoutGrid,
  'web-design': PanelsTopLeft,
  it: Laptop,
  'architecture-interior': Building2,
  'visual-editorial': Palette,
  'video-motion': Clapperboard,
};

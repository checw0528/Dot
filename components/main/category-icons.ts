import { Building2, Clapperboard, Laptop, LayoutGrid, Palette, PanelsTopLeft } from 'lucide-react';

import type { LucideIcon } from 'lucide-react';
import type { CategorySlug } from './types';

export const CATEGORY_ICONS: Record<CategorySlug, LucideIcon> = {
  all: LayoutGrid,
  'web-design': PanelsTopLeft,
  it: Laptop,
  architecture: Building2,
  'visual-editing': Palette,
  'motion-graphics': Clapperboard,
};

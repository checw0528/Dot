import { clsx } from 'clsx';

import type { ReactNode } from 'react';

type BadgeTone = 'plain' | 'sub' | 'outline' | 'error';

const TONE_CLASSES: Record<BadgeTone, string> = {
  plain: 'rounded-(--radius-sm) border-(--border-default) bg-(--bg-default)',
  sub: 'rounded-(--radius-sm) border-(--border-default) bg-(--bg-sub)',
  outline: 'rounded-(--radius-sm) border-(--text-muted) bg-(--bg-default)',
  error: 'rounded-full border-(--point-error) bg-(--point-error-bg) text-(--point-error)',
};

type GrowthBadgeProps = {
  tone?: BadgeTone;
  children: ReactNode;
};

export function GrowthBadge({ tone = 'plain', children }: GrowthBadgeProps) {
  return (
    <span
      className={clsx(
        'type-caption inline-flex h-5.5 shrink-0 items-center border px-(--space-xs) whitespace-nowrap',
        TONE_CLASSES[tone],
      )}
    >
      {children}
    </span>
  );
}

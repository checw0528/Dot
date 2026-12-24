import { useEffect, useRef } from 'react';
import Image from 'next/image';
import { LayoutGrid } from 'lucide-react';

import { ROUTES } from '@/lib/routes';

import { CATEGORY_ICONS } from './category-icons';
import { getOrbitKeyframes, getOrbitStyles, ORBIT_INNER_PARTS } from './orbit-keyframes';

import type { OrbitInnerPart } from './orbit-keyframes';
import type { Category, CategorySlug } from './types';

type OrbitCardProps = {
  category: Category;
  initialPhase: number;
  durationMs: number;
  onSelect: (card: HTMLLIElement, slug: CategorySlug) => void;
};

export function OrbitCard({ category, initialPhase, durationMs, onSelect }: OrbitCardProps) {
  const cardRef = useRef<HTMLLIElement>(null);

  useEffect(() => {
    const card = cardRef.current;
    if (!card) return;

    const options = { duration: durationMs, iterations: Infinity };
    const animations = [card.animate(getOrbitKeyframes('position'), options)];
    ORBIT_INNER_PARTS.forEach((part) => {
      const element = card.querySelector(`[data-part="${part}"]`);
      if (element) animations.push(element.animate(getOrbitKeyframes(part), options));
    });
    // 한 바퀴 뒤에서 시작해야 카드를 골라 되감을 때도 0보다 작아지지 않는다.
    animations.forEach((animation) => {
      animation.currentTime = (1 + initialPhase) * durationMs;
    });

    return () => animations.forEach((animation) => animation.cancel());
  }, [durationMs, initialPhase]);

  const handleClick = () => {
    if (cardRef.current) onSelect(cardRef.current, category.slug);
  };

  const { slug, name, postCount, preview } = category;
  const Icon = CATEGORY_ICONS[slug] ?? LayoutGrid;
  const countLabel = postCount === null ? '' : ` · ${postCount.toLocaleString('ko-KR')}건`;
  const initialStyles = getOrbitStyles(initialPhase);

  // data-part는 위의 useEffect에서 함께 움직일 부분을 찾을 때 쓴다.
  const getPartProps = (part: OrbitInnerPart) => ({
    'data-part': part,
    style: initialStyles[part],
  });

  return (
    <li ref={cardRef} style={initialStyles.position} className="absolute top-0 left-1/2">
      <div
        {...getPartProps('size')}
        className="absolute -top-51.5 -left-46 h-103 w-92 overflow-clip rounded-xs border border-(--border-default) bg-(--bg-sub) shadow-xl"
      >
        <div
          {...getPartProps('photoArea')}
          aria-hidden
          className="absolute inset-x-0 top-11.25 bottom-0 origin-top overflow-clip"
        >
          <div {...getPartProps('photo')} className="absolute inset-0">
            {preview?.imageId ? (
              <Image
                src={ROUTES.image(preview.imageId)}
                alt=""
                fill
                sizes="368px"
                className="object-cover"
              />
            ) : (
              <div className="flex size-full flex-col items-center justify-center gap-(--space-xs)">
                <Icon className="size-9" />
                <p {...getPartProps('emptyText')} className="type-caption">
                  {preview?.title ?? '대표 포트폴리오 미리보기'}
                  {countLabel}
                </p>
              </div>
            )}
          </div>
        </div>

        <div
          {...getPartProps('titleBar')}
          aria-hidden
          className="absolute inset-x-0 top-0 h-11.25 origin-top border-b border-(--border-default) bg-(--bg-default)"
        >
          <p
            {...getPartProps('titleText')}
            className="flex h-full w-max origin-left items-center px-(--space-sm) text-(length:--fs-body) leading-6 font-bold"
          >
            {name}
          </p>
        </div>

        {preview?.imageId && (
          <p
            {...getPartProps('caption')}
            aria-hidden
            className="type-caption absolute inset-x-0 bottom-0 flex justify-center bg-(--bg-default) px-(--space-sm) py-(--space-xs)"
          >
            <span className="truncate">{preview.title}</span>
            <span className="shrink-0 whitespace-pre">{countLabel}</span>
          </p>
        )}

        <button
          type="button"
          onClick={handleClick}
          aria-label={name}
          className="absolute inset-0 cursor-pointer"
        />
      </div>
    </li>
  );
}

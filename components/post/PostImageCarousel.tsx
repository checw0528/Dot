'use client';

import { useState } from 'react';
import Image from 'next/image';
import { ChevronLeft, ChevronRight, ImageIcon, Star } from 'lucide-react';

import { Toast, useToast } from '@/components/common/Toast';
import { ROUTES } from '@/lib/routes';

import { usePinToggle } from './usePinToggle';

type PostImageCarouselProps = {
  postId: number;
  title: string;
  imageIds: string[];
  canPin: boolean;
  isPinned: boolean;
};

export function PostImageCarousel({
  postId,
  title,
  imageIds,
  canPin,
  isPinned,
}: PostImageCarouselProps) {
  const [current, setCurrent] = useState(0);
  const { message, showToast } = useToast();
  const { isPending, handlePinToggle } = usePinToggle(showToast);
  const index = Math.min(current, Math.max(0, imageIds.length - 1));
  const imageId = imageIds[index];
  const move = (step: number) => setCurrent((index + step + imageIds.length) % imageIds.length);

  return (
    <div className="pd-image">
      {imageId ? (
        // 비공개로 바꾸면 바로 막히도록, 최적화 캐시를 거치지 않고 매번 권한을 확인하는 주소로 불러옵니다.
        <Image
          key={imageId}
          src={ROUTES.image(imageId)}
          alt={`${title} 이미지 ${index + 1}`}
          fill
          sizes="(max-width: 680px) 100vw, 680px"
          loading="eager"
          unoptimized
          className="object-contain"
        />
      ) : (
        <ImageIcon aria-label="이미지 없음" className="m-auto size-10 text-(--text-muted)" />
      )}
      {canPin && (
        <button
          type="button"
          aria-label="대표 작업물 고정"
          aria-pressed={isPinned}
          disabled={isPending}
          className="pd-star"
          onClick={() => handlePinToggle(postId)}
        >
          <Star size={16} />
        </button>
      )}
      {imageIds.length > 1 && (
        <>
          <button
            type="button"
            aria-label="이전 이미지"
            className="pd-arrow"
            onClick={() => move(-1)}
          >
            <ChevronLeft size={14} />
          </button>
          <button
            type="button"
            aria-label="다음 이미지"
            className="pd-arrow"
            onClick={() => move(1)}
          >
            <ChevronRight size={14} />
          </button>
          <div className="pd-dots">
            {imageIds.map((id, dotIndex) => (
              <button
                key={id}
                type="button"
                aria-label={`${dotIndex + 1}번째 이미지`}
                aria-current={dotIndex === index}
                onClick={() => setCurrent(dotIndex)}
              />
            ))}
          </div>
        </>
      )}
      <Toast message={message} />
    </div>
  );
}

'use client';

import { useOptimistic, useState, useTransition } from 'react';
import { Heart } from 'lucide-react';

import { LoginGuideDialog } from '@/components/common/LoginGuideDialog';
import { Toast, useToast } from '@/components/common/Toast';
import { cn } from '@/lib/utils';

import { setLike } from './actions';

type LikeButtonProps = {
  postId: number;
  isLiked: boolean;
  likeCount: number;
  isLoggedIn: boolean;
  className?: string;
};

export function LikeButton({ postId, isLiked, likeCount, isLoggedIn, className }: LikeButtonProps) {
  const [like, setOptimisticLike] = useOptimistic({ isLiked, count: likeCount });
  const [isPending, startTransition] = useTransition();
  const [isGuideOpen, setIsGuideOpen] = useState(false);
  const { message, showToast } = useToast();

  const handleClick = () => {
    if (!isLoggedIn) {
      setIsGuideOpen(true);
      return;
    }
    if (isPending) return;
    startTransition(async () => {
      const next = !like.isLiked;
      setOptimisticLike({ isLiked: next, count: Math.max(0, like.count + (next ? 1 : -1)) });
      try {
        const result = await setLike(postId, next);
        if (!result.ok) showToast(result.message);
      } catch {
        showToast('좋아요를 바꾸지 못했어요. 네트워크를 확인해 주세요.');
      }
    });
  };

  return (
    <>
      <button
        type="button"
        aria-label={`좋아요 ${like.count}개`}
        aria-pressed={like.isLiked}
        className={cn('inline-flex cursor-pointer items-center gap-1', className)}
        onClick={handleClick}
      >
        <Heart
          className={cn('size-4', like.isLiked && 'fill-(--point-error) text-(--point-error)')}
        />
        {like.count.toLocaleString('ko-KR')}
      </button>
      {isGuideOpen && (
        <LoginGuideDialog
          description="로그인하면 마음에 드는 작업물에 좋아요를 남길 수 있어요."
          onClose={() => setIsGuideOpen(false)}
        />
      )}
      <Toast message={message} />
    </>
  );
}

import Image from 'next/image';
import Link from 'next/link';
import { ImageIcon } from 'lucide-react';

import { LikeButton } from '@/components/like/LikeButton';
import { ROUTES } from '@/lib/routes';

import type { LikedPost } from './types';

type LikedPostCardProps = {
  post: LikedPost;
};

// 하트를 누르면 좋아요가 취소되고 목록에서 빠진다
export function LikedPostCard({ post }: LikedPostCardProps) {
  return (
    <article className="relative flex aspect-320/292 items-center justify-center overflow-hidden bg-(--bg-sub)">
      {post.imageId ? (
        <Image
          src={ROUTES.image(post.imageId)}
          alt=""
          fill
          sizes="(max-width: 768px) 50vw, 33vw"
          className="object-cover"
        />
      ) : (
        <ImageIcon aria-hidden="true" className="size-8 text-(--text-muted)" />
      )}
      <Link href={ROUTES.post(post.id)} aria-label={post.title} className="absolute inset-0" />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 flex items-center justify-between gap-(--space-xs) bg-(--bg-default)/90 px-3 py-2">
        <div className="min-w-0">
          <p className="truncate text-(length:--fs-body-sub) leading-5 font-bold">{post.title}</p>
          <p className="truncate text-(length:--fs-caption) leading-4 font-medium text-(--text-sub)">
            {post.authorNickname ? `@${post.authorNickname}` : '탈퇴한 사용자'}
          </p>
        </div>
        <LikeButton
          postId={post.id}
          isLiked
          likeCount={post.likeCount}
          isLoggedIn
          className="pointer-events-auto shrink-0 p-1 text-(length:--fs-caption) font-medium"
        />
      </div>
    </article>
  );
}

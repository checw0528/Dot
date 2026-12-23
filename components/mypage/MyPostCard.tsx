import Image from 'next/image';
import Link from 'next/link';
import { ImageIcon } from 'lucide-react';

import { ROUTES } from '@/lib/routes';

import type { MyPost } from './types';

type MyPostCardProps = {
  post: MyPost;
};

export function MyPostCard({ post }: MyPostCardProps) {
  return (
    <Link href={ROUTES.post(post.id)} className="flex flex-col gap-(--space-xs)">
      <div className="relative flex aspect-320/292 items-center justify-center overflow-hidden bg-(--bg-sub)">
        {post.imageId ? (
          <Image
            src={ROUTES.image(post.imageId)}
            alt=""
            fill
            sizes="(max-width: 768px) 50vw, 33vw"
            unoptimized={post.isPrivate} // 비공개 글의 이미지는 캐싱하지 않는다
            className="object-cover"
          />
        ) : (
          <ImageIcon aria-hidden="true" className="size-8 text-(--text-muted)" />
        )}
        {post.isPrivate && (
          <span className="absolute top-2 left-2 rounded-(--radius-pill) bg-(--bg-strong) px-2.5 py-1 text-(length:--fs-caption) leading-4 font-medium text-(--text-inverse)">
            비공개
          </span>
        )}
      </div>
      <p className="truncate text-(length:--fs-body-sub) leading-5.5 font-bold">{post.title}</p>
      <p className="flex justify-between gap-(--space-xs) text-(length:--fs-caption) leading-4 text-(--text-muted)">
        <span className="truncate">{post.workTypeName}</span>
        <span className="shrink-0">{post.publishedAt}</span>
      </p>
    </Link>
  );
}

import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';

import { ROUTES } from '@/lib/routes';

import type { CategoryPost } from './types';

type SearchResultItemProps = {
  post: CategoryPost;
};

export function SearchResultItem({ post }: SearchResultItemProps) {
  const details = [post.authorName, post.workType, post.toolNames.join(', ')].filter(Boolean);

  return (
    <li>
      <Link
        href={ROUTES.post(post.id)}
        className="flex h-13.5 items-center gap-(--space-xs) rounded-lg border border-(--border-default) bg-(--bg-sub) px-(--space-xs)"
      >
        <span className="type-caption relative grid h-9 w-12 shrink-0 place-items-center overflow-hidden rounded-lg border border-(--point-purple-dark) bg-(--bg-default)">
          {post.imageId ? (
            <Image
              src={ROUTES.image(post.imageId)}
              alt=""
              fill
              sizes="48px"
              className="object-cover"
            />
          ) : (
            'IMG'
          )}
        </span>
        <span className="min-w-0 flex-1">
          <span className="block truncate text-(length:--fs-body-sub) leading-5.5 font-medium tracking-tight">
            {post.title}
          </span>
          <span className="type-caption block truncate text-(--text-sub)">
            {details.join(' · ')}
          </span>
        </span>
        <ArrowRight className="mx-2 size-3.5 shrink-0" aria-hidden />
      </Link>
    </li>
  );
}

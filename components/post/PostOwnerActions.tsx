'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';

import { ROUTES } from '@/lib/routes';

import { DeletePostDialog } from './DeletePostDialog';

export function PostOwnerActions({ postId }: { postId: number }) {
  const router = useRouter();
  const [isDeleting, setIsDeleting] = useState(false);

  return (
    <>
      <Link href={ROUTES.postEdit(postId)} className="pd-edit">
        수정
      </Link>
      <button type="button" className="pd-remove" onClick={() => setIsDeleting(true)}>
        삭제
      </button>
      {isDeleting && (
        <DeletePostDialog
          postId={postId}
          onClose={() => setIsDeleting(false)}
          onDeleted={() => router.replace(ROUTES.home)}
        />
      )}
    </>
  );
}

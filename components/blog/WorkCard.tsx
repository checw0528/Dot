'use client';

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';

import { Toast, useToast } from '@/components/common/Toast';
import { DeletePostDialog } from '@/components/post/DeletePostDialog';
import { usePinToggle } from '@/components/post/usePinToggle';
import { ROUTES } from '@/lib/routes';

import type { Work } from './queries';

type WorkCardProps = { work: Work; canManage: boolean; hasPin: boolean };

export function WorkCard({ work, canManage, hasPin }: WorkCardProps) {
  const [isDeleting, setIsDeleting] = useState(false);
  const { message, showToast } = useToast();
  const { isPending, handlePinToggle } = usePinToggle(showToast);

  return (
    <article className="dtb-work">
      {work.imageId && <Image src={ROUTES.image(work.imageId)} alt="" fill sizes="(max-width: 850px) 100vw, 400px" unoptimized={work.isPrivate} />}
      <div className="dtb-hov dtb-shade"><b>{work.title}</b><p>{work.summary}</p></div>
      <Link className="dtb-link" href={ROUTES.post(work.id)} aria-label={work.title} />
      {work.isPrivate && <span className="dtb-priv">비공개</span>}
      {canManage && (
        <div className="dtb-acts">
          <span className="dtb-hov dtb-acts" style={{ position: 'static' }}>
            <Link href={ROUTES.postEdit(work.id)}>수정</Link>
            <button type="button" className="dtb-del" onClick={() => setIsDeleting(true)}>삭제</button>
          </span>
          {hasPin && !work.isPrivate && (
            <button
              type="button"
              aria-label="대표 작업물 고정"
              aria-pressed={work.isPinned}
              disabled={isPending}
              className={`dtb-star ${work.isPinned ? 'dtb-on' : ''}`}
              onClick={() => handlePinToggle(work.id)}
            >
              ★
            </button>
          )}
        </div>
      )}
      {isDeleting && <DeletePostDialog postId={work.id} onClose={() => setIsDeleting(false)} onDeleted={() => setIsDeleting(false)} />}
      <Toast message={message} />
    </article>
  );
}

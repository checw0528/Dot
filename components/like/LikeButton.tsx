'use client';

import { useState } from 'react';
import { Heart } from 'lucide-react';

export function LikeButton() {
  const [isLiked, setIsLiked] = useState(false);

  const handleClick = () => setIsLiked((prev) => !prev);

  return (
    <button type="button" aria-label="좋아요" aria-pressed={isLiked} className="flex cursor-pointer items-center gap-1" onClick={handleClick}>
      <Heart className={isLiked ? 'size-4 fill-(--point-error) text-(--point-error)' : 'size-4'} />
      1.2k
    </button>
  );
}

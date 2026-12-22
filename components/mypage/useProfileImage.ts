import { useState } from 'react';

import { IMAGE_EXTENSIONS, MAX_IMAGE_BYTES } from './schemas';

type ImageChange = { file: File; previewUrl: string } | 'reset' | null; // null이면 바꾸지 않음

export type ProfileImageField = ReturnType<typeof useProfileImage>;

// 고른 사진을 저장 전까지 화면에만 보여준다. 실제 업로드는 저장할 때 한다
export function useProfileImage(savedUrl: string | null) {
  const [change, setChange] = useState<ImageChange>(null);
  const [rejectedName, setRejectedName] = useState('');
  const [error, setError] = useState('');
  const selected = change !== null && change !== 'reset' ? change : null;

  const replaceChange = (nextChange: ImageChange) => {
    if (selected) URL.revokeObjectURL(selected.previewUrl);
    setChange(nextChange);
    setRejectedName('');
    setError('');
  };

  const select = (file: File) => {
    if (!(file.type in IMAGE_EXTENSIONS)) {
      setRejectedName(file.name);
      setError('jpg, png, webp 파일만 업로드할 수 있어요.');
    } else if (file.size > MAX_IMAGE_BYTES) {
      setRejectedName(file.name);
      setError('파일 크기는 최대 10MB 이하만 업로드할 수 있어요.');
    } else {
      replaceChange({ file, previewUrl: URL.createObjectURL(file) });
    }
  };

  return {
    url: change === 'reset' ? null : (selected?.previewUrl ?? savedUrl),
    file: selected?.file ?? null,
    fileName: rejectedName || selected?.file.name,
    isReset: change === 'reset',
    error,
    select,
    reset: () => replaceChange(savedUrl ? 'reset' : null),
    setError,
  };
}

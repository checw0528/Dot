import { clsx } from 'clsx';
import { Upload } from 'lucide-react';

import { ProfileImage } from '@/components/common/ProfileImage';

import { ImagePicker } from './ImagePicker';

import type { ProfileImageField } from './useProfileImage';

type UploadCardProps = {
  title: string;
  shape: 'banner' | 'avatar';
  image: ProfileImageField;
  isSaving: boolean;
};

export function UploadCard({ title, shape, image, isSaving }: UploadCardProps) {
  const isUploading = isSaving && image.file !== null;

  return (
    <div className="flex items-center gap-(--space-sm) p-(--space-sm) text-(length:--fs-caption) leading-4 font-medium">
      <div
        className={clsx(
          'relative h-16 shrink-0 overflow-hidden border bg-(--bg-sub)',
          shape === 'banner' ? 'w-24 rounded-(--radius-sm)' : 'w-16 rounded-(--radius-pill)',
          image.error ? 'border-(--point-error)' : 'border-(--border-default)',
        )}
      >
        <ProfileImage src={image.url} sizes="96px" />
      </div>
      <div className="flex min-w-0 flex-1 flex-col items-start gap-1">
        <p className="flex w-full justify-between leading-4.5">
          <span className="font-bold">{title}</span>
          {image.error && <span className="text-(--point-error)">업로드 실패</span>}
        </p>
        {image.fileName && <p className="w-full truncate">{image.fileName}</p>}
        {image.error && (
          <p role="alert" className="text-(--point-error)">
            {image.error}
          </p>
        )}
        {isUploading ? (
          <p role="status" className="text-(--text-muted)">
            업로드 중...
          </p>
        ) : (
          <div className="flex flex-wrap items-center gap-(--space-xs)">
            <ImagePicker
              label={`${title} 업로드`}
              disabled={isSaving}
              onSelect={image.select}
              className="flex h-6.5 cursor-pointer items-center gap-1 rounded-(--radius-sm) border border-(--border-default) px-(--space-xs)"
            >
              <Upload className="size-3.75" />
              사진 업로드
            </ImagePicker>
            {image.url && (
              <button
                type="button"
                disabled={isSaving}
                onClick={image.reset}
                className="cursor-pointer text-(--text-sub)"
              >
                기본 이미지로
              </button>
            )}
          </div>
        )}
        {!image.fileName && <p className="text-(--text-muted)">jpg · png · webp (최대 10MB)</p>}
      </div>
    </div>
  );
}

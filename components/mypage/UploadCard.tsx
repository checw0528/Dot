import { clsx } from 'clsx';
import { Upload } from 'lucide-react';

import type { UploadStatus } from './types';

type UploadCardProps = {
  title: string;
  shape: 'banner' | 'avatar';
  status?: UploadStatus;
};

export function UploadCard({ title, shape, status = { state: 'idle' } }: UploadCardProps) {
  return (
    <div className="flex items-center gap-(--space-sm) p-(--space-sm) text-(length:--fs-caption) leading-4 font-medium">
      <div
        className={clsx(
          'h-16 shrink-0 border bg-(--bg-sub)',
          shape === 'banner' ? 'w-24 rounded-(--radius-sm)' : 'w-16 rounded-(--radius-pill)',
          status.state === 'error' ? 'border-(--point-error)' : 'border-(--border-default)',
        )}
      />
      <div className="flex min-w-0 flex-1 flex-col items-start gap-1">
        <p className="flex w-full justify-between leading-4.5">
          <span className="font-bold">{title}</span>
          {status.state === 'uploading' && <span>{status.percent}%</span>}
          {status.state === 'error' && <span className="text-(--point-error)">업로드 실패</span>}
        </p>
        {status.state !== 'idle' && <p>{status.fileName}</p>}
        {status.state === 'uploading' && (
          <>
            <progress
              value={status.percent}
              max={100}
              aria-label={`${title} 업로드`}
              className="h-1.5 w-full appearance-none overflow-hidden rounded-(--radius-pill) [&::-moz-progress-bar]:bg-(--raw-navy-line) [&::-webkit-progress-bar]:bg-(--border-default) [&::-webkit-progress-value]:bg-(--raw-navy-line)"
            />
            <p className="text-(--text-muted)">{status.description}</p>
          </>
        )}
        {status.state === 'error' && <p className="text-(--point-error)">{status.message}</p>}
        {status.state !== 'uploading' && (
          <button
            type="button"
            className="flex h-6.5 cursor-pointer items-center gap-1 rounded-(--radius-sm) border border-(--border-default) px-(--space-xs)"
          >
            <Upload className="size-3.75" />
            사진 업로드
          </button>
        )}
        {status.state === 'idle' && (
          <p className="text-(--text-muted)">jpg · png · webp (최대 10MB)</p>
        )}
      </div>
    </div>
  );
}

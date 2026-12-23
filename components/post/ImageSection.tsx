'use client';

import { useState, type ChangeEvent } from 'react';
import Image from 'next/image';
import { ArrowDown, ArrowUp, CloudUpload, ImageIcon, RefreshCw, Trash2 } from 'lucide-react';

import { ROUTES } from '@/lib/routes';

import { MAX_POST_IMAGES, POST_IMAGE_ACCEPT } from './image-rules';

import type { PostImage } from './types';
import type { ImageUpload } from './usePostImages';

// 대표사진 칸 크기 (Tailwind 클래스가 안 먹는 경우에도 적용되도록 style로 지정)
const COVER_SLOT = {
  width: 160,
  height: 160,
  flexShrink: 0,
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'center',
  justifyContent: 'center',
} as const;

// 이 파일 전용 스타일 (Tailwind 클래스가 적용되지 않는 부분을 직접 지정)
const CSS = `
.is-drop { position: relative; min-height: 320px; border: 1px dashed var(--border-default); }
.is-drop input { position: absolute; width: 1px; height: 1px; opacity: 0; overflow: hidden; clip: rect(0 0 0 0); } /* 키보드 접근은 유지하고 '파일 선택' 기본 버튼만 숨김 */
.is-text { flex: 1 1 160px; min-width: 0; overflow-wrap: anywhere; }
.is-progress { display: block; width: 100%; max-width: 650px; height: 6px; margin-top: var(--space-xs); border: 0; border-radius: 0; appearance: none; overflow: hidden; background: var(--button-primary); }
.is-progress::-webkit-progress-bar { background: var(--button-primary); }
.is-progress::-webkit-progress-value { background: var(--point-purple); }
.is-progress::-moz-progress-bar { background: var(--point-purple); }
`;

type ImageSectionProps = {
  images: PostImage[];
  uploads: ImageUpload[];
  notice: string | null;
  error?: string;
  thumbnailId: string | null;
  onFiles: (files: File[], replaceId?: string) => void;
  onRetry: (upload: ImageUpload) => void;
  onCancel: (key: string) => void;
  onSwap: (firstId: string, secondId: string) => void;
  onRemove: (imageId: string) => void;
  onThumbnailChange: (imageId: string) => void;
};

const CARD =
  'flex flex-col gap-(--space-xs) rounded-(--radius-md) bg-(--bg-default) p-(--space-md)';
const SMALL =
  'type-caption flex cursor-pointer items-center gap-1 rounded-(--radius-sm) border border-(--border-default) p-(--space-xs) disabled:cursor-default disabled:opacity-40';
const ROW = 'rounded-(--radius-sm) border border-(--border-default) p-(--space-sm)';

const formatSize = (size: number) => `${(size / 1024 / 1024).toFixed(1)} MB`;

export function ImageSection({
  images,
  uploads,
  notice,
  error,
  thumbnailId,
  onFiles,
  onRetry,
  onCancel,
  onSwap,
  onRemove,
  onThumbnailChange,
}: ImageSectionProps) {
  const [isDragging, setIsDragging] = useState(false);

  const handleFileChange = (event: ChangeEvent<HTMLInputElement>, replaceId?: string) => {
    onFiles([...(event.target.files ?? [])], replaceId);
    event.target.value = '';
  };

  return (
    <>
      <section className={CARD}>
        <style>{CSS}</style>
        <div className="flex flex-wrap justify-between gap-(--space-xs)">
          <h2 className="type-subheading">이미지 업로드 및 파일 관리</h2>
          <p className="type-caption text-(--text-muted)">
            jpg · png · webp (최대 10MB) · gif (최대 20MB) / 게시글당 최대 {MAX_POST_IMAGES}장
          </p>
        </div>
        <label
          className={`is-drop type-caption flex cursor-pointer flex-col items-center justify-center gap-(--space-xs) rounded-(--radius-sm) bg-(--bg-sub) text-center ${isDragging ? 'outline-2 outline-(--point-purple)' : ''}`}
          onDragOver={(event) => {
            event.preventDefault();
            setIsDragging(true);
          }}
          onDragLeave={() => setIsDragging(false)}
          onDrop={(event) => {
            event.preventDefault();
            setIsDragging(false);
            onFiles([...event.dataTransfer.files]);
          }}
        >
          <CloudUpload className="size-6" />
          <span>여기에 이미지를 끌어다 놓거나 클릭해서 첨부하세요</span>
          <span className="text-(--text-muted)">
            최종 표시 순서는 본문(에디터)에 배치된 순서를 기준으로 해요.
          </span>
          <input type="file" accept={POST_IMAGE_ACCEPT} multiple onChange={handleFileChange} />
        </label>
        {notice && (
          <p role="alert" className="input-error-message whitespace-pre-line">
            {notice}
          </p>
        )}
        <p className="type-caption flex justify-between">
          <span>첨부 파일 목록 (본문 배치 순서 기준)</span>
          <span>총 {images.length}개</span>
        </p>
        <ul className="flex flex-col gap-(--space-xs)">
          {images.map((image, index) => (
            <li key={image.id} className={ROW}>
              <div className="flex flex-wrap items-center gap-(--space-xs)">
                <span className="relative size-16 shrink-0 overflow-hidden rounded-(--radius-sm) border border-(--border-default) bg-(--bg-sub)">
                  {/* 아직 공개되지 않은 이미지라 최적화(캐시)를 거치지 않습니다 */}
                  <Image
                    src={ROUTES.image(image.id)}
                    alt=""
                    fill
                    unoptimized
                    className="object-cover"
                  />
                </span>
                <div className="is-text">
                  <p className="type-caption">
                    {image.name}
                    <span className="block text-(--text-muted)">
                      {formatSize(image.size)} · 업로드 완료
                    </span>
                  </p>
                </div>
                <div className="flex gap-(--space-xs)">
                  <button
                    type="button"
                    aria-label="위로"
                    disabled={index === 0}
                    className={SMALL}
                    onClick={() => onSwap(image.id, images[index - 1].id)}
                  >
                    <ArrowUp className="size-3" />
                  </button>
                  <button
                    type="button"
                    aria-label="아래로"
                    disabled={index === images.length - 1}
                    className={SMALL}
                    onClick={() => onSwap(image.id, images[index + 1].id)}
                  >
                    <ArrowDown className="size-3" />
                  </button>
                  <label className={SMALL}>
                    <RefreshCw className="size-3" />
                    교체
                    <input
                      type="file"
                      className="sr-only"
                      accept={POST_IMAGE_ACCEPT}
                      onChange={(event) => handleFileChange(event, image.id)}
                    />
                  </label>
                  <button
                    type="button"
                    className={`${SMALL} text-(--point-error)`}
                    onClick={() => onRemove(image.id)}
                  >
                    <Trash2 className="size-3" />
                    삭제
                  </button>
                </div>
              </div>
            </li>
          ))}
          {uploads.map((upload) => (
            <li key={upload.key} className={ROW}>
              <div className="flex flex-wrap items-center gap-(--space-xs)">
                <ImageIcon className="size-8 rounded-(--radius-sm) bg-(--text-muted) p-(--space-xs) text-(--text-inverse)" />
                <div className="is-text">
                  <p className="type-caption">
                    {upload.file.name}
                    {upload.error ? (
                      <span role="alert" className="block text-(--point-error)">
                        {upload.error}
                      </span>
                    ) : (
                      <span className="block text-(--text-muted)">
                        {formatSize(upload.file.size)} · 업로드 중({upload.progress}%)
                      </span>
                    )}
                  </p>
                  {!upload.error && (
                    <progress className="is-progress" max={100} value={upload.progress} />
                  )}
                </div>
                {upload.error && (
                  <>
                    <button type="button" className={SMALL} onClick={() => onRetry(upload)}>
                      <RefreshCw className="size-3" />
                      다시 시도
                    </button>
                    <button type="button" className={SMALL} onClick={() => onCancel(upload.key)}>
                      <Trash2 className="size-3" />
                      취소
                    </button>
                  </>
                )}
              </div>
            </li>
          ))}
        </ul>
        {error && images.length === 0 && <p className="input-error-message">{error}</p>}
      </section>

      <section className={CARD}>
        <div className="flex flex-wrap justify-between gap-x-(--space-xs)">
          <h2 className="type-subheading">대표사진 설정</h2>
          <p className="type-caption text-(--text-muted)">
            피드 썸네일로 보여줄 대표사진을 선택해 주세요.
          </p>
        </div>
        <div className="flex flex-wrap gap-(--space-xs) rounded-(--radius-sm) bg-(--bg-sub) p-(--space-xs)">
          {images.map((image) => (
            <button
              key={image.id}
              type="button"
              aria-label={`${image.name} 대표사진으로 선택`}
              aria-pressed={thumbnailId === image.id}
              style={COVER_SLOT}
              className={`relative cursor-pointer overflow-hidden rounded-(--radius-sm) border-2 bg-(--bg-default) ${thumbnailId === image.id ? 'border-(--point-purple)' : 'border-transparent'}`}
              onClick={() => onThumbnailChange(image.id)}
            >
              {/* 아직 공개되지 않은 이미지라 최적화(캐시)를 거치지 않습니다 */}
              <Image
                src={ROUTES.image(image.id)}
                alt=""
                fill
                unoptimized
                className="object-cover"
              />
              {thumbnailId === image.id && (
                <span className="type-caption absolute top-1 left-1 rounded-(--radius-pill) bg-(--point-purple) px-(--space-xs) text-(--text-inverse)">
                  대표사진
                </span>
              )}
            </button>
          ))}
          <label
            style={COVER_SLOT}
            className="type-caption cursor-pointer rounded-(--radius-sm) bg-(--bg-default)"
          >
            <ImageIcon className="size-4" />
            사진 추가
            <input
              type="file"
              className="sr-only"
              accept={POST_IMAGE_ACCEPT}
              onChange={handleFileChange}
            />
          </label>
        </div>
      </section>
    </>
  );
}

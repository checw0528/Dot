'use client';

import { useState } from 'react';
import { ArrowDown, ArrowUp, CloudUpload, ImageIcon, RefreshCw, Trash2 } from 'lucide-react';

const FILES = [
  { id: 'f1', name: 'main_wireframe.png', status: '1.8 MB · 업로드 완료', progress: 100 },
  { id: 'f2', name: 'user_flow_diagram.webp', status: '2.1 MB · 업로드 중(65%)', progress: 65 },
];

// 대표사진 칸 크기 (Tailwind 클래스가 안 먹는 경우에도 적용되도록 style로 지정)
const COVER_SLOT = { width: 160, height: 160, flexShrink: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' } as const;

// 이 파일 전용 스타일 (Tailwind 클래스가 적용되지 않는 부분을 직접 지정)
const CSS = `
.is-drop { position: relative; min-height: 676px; border: 1px dashed var(--border-default); }
.is-drop input { position: absolute; width: 1px; height: 1px; opacity: 0; overflow: hidden; clip: rect(0 0 0 0); } /* 키보드 접근은 유지하고 '파일 선택' 기본 버튼만 숨김 */
.is-text { flex: 1; min-width: 0; }
.is-progress { display: block; width: 100%; max-width: 650px; height: 6px; margin-top: var(--space-xs); border: 0; border-radius: 0; appearance: none; overflow: hidden; background: var(--button-primary); }
.is-progress::-webkit-progress-bar { background: var(--button-primary); }
.is-progress::-webkit-progress-value { background: var(--point-purple); }
.is-progress::-moz-progress-bar { background: var(--point-purple); }
`;

type ImageSectionProps = {
  hasError: boolean;
};

const CARD = 'flex flex-col gap-(--space-xs) rounded-(--radius-md) bg-(--bg-default) p-(--space-md)';
const SMALL = 'type-caption flex items-center gap-1 rounded-(--radius-sm) border border-(--border-default) p-(--space-xs)';

export function ImageSection({ hasError }: ImageSectionProps) {
  const [files, setFiles] = useState(FILES);
  const [coverId, setCoverId] = useState('f1');

  // 화살표: 두 항목의 순서를 바꾼다
  const handleMove = (from: number, to: number) => {
    if (to < 0 || to >= files.length) return;
    const next = [...files];
    [next[from], next[to]] = [next[to], next[from]];
    setFiles(next);
  };

  return (
    <>
      <section className={CARD}>
        <style>{CSS}</style>
        <div className="flex flex-wrap justify-between gap-(--space-xs)">
          <h2 className="type-subheading">이미지 업로드 및 파일 관리</h2>
          <p className="type-caption text-(--text-muted)">jpg · png · webp (최대 10MB) · gif (최대 20MB) / 게시글당 최대 20장</p>
        </div>
        <label className="is-drop type-caption flex cursor-pointer flex-col items-center justify-center gap-(--space-xs) rounded-(--radius-sm) bg-(--bg-sub) text-center">
          <CloudUpload className="size-6" />
          <span>여기에 이미지를 끌어다 놓거나 클릭해서 첨부하세요</span>
          <span className="text-(--text-muted)">최종 표시 순서는 본문(에디터)에 배치된 순서를 기준으로 해요.</span>
          <input type="file" accept=".jpg,.png,.webp,.gif" multiple />
        </label>
        <p className="type-caption flex justify-between"><span>첨부 파일 목록 (본문 배치 순서 기준)</span><span>총 {files.length}개</span></p>
        <ul className="flex flex-col gap-(--space-xs)">
          {files.map((file, index) => (
            <li key={file.id} className="rounded-(--radius-sm) border border-(--border-default) p-(--space-sm)">
              <div className="flex flex-wrap items-center gap-(--space-xs)">
                <ImageIcon className="size-8 rounded-(--radius-sm) bg-(--button-primary) p-(--space-xs) text-(--text-inverse)" />
                <div className="is-text">
                  <p className="type-caption">{file.name}<span className="block text-(--text-muted)">{file.status}</span></p>
                  {file.progress < 100 && <progress className="is-progress" max={100} value={file.progress} />}
                </div>
                <button type="button" aria-label="위로" className={SMALL} onClick={() => handleMove(index, index - 1)}><ArrowUp className="size-3" /></button>
                <button type="button" aria-label="아래로" className={SMALL} onClick={() => handleMove(index, index + 1)}><ArrowDown className="size-3" /></button>
                <button type="button" className={SMALL}><RefreshCw className="size-3" />교체</button>
                <button type="button" className={`${SMALL} text-(--point-error)`} onClick={() => setFiles(files.filter((item) => item.id !== file.id))}><Trash2 className="size-3" />삭제</button>
              </div>
            </li>
          ))}
        </ul>
        {hasError && files.length === 0 && <p className="input-error-message">본문에 글이나 이미지를 하나 이상 넣어 주세요</p>}
      </section>

      <section className={CARD}>
        <div className="flex justify-between">
          <h2 className="type-subheading">대표사진 설정</h2>
          <p className="type-caption text-(--text-muted)">피드 썸네일로 보여줄 대표사진을 선택해 주세요.</p>
        </div>
        <div className="flex flex-wrap gap-(--space-xs) rounded-(--radius-sm) bg-(--bg-sub) p-(--space-xs)">
          {files.map((file) => (
            <button key={file.id} type="button" aria-label={`${file.name} 대표사진으로 선택`} style={COVER_SLOT} className={`relative rounded-(--radius-sm) border-2 bg-(--bg-default) ${coverId === file.id ? 'border-(--point-purple)' : 'border-transparent'}`} onClick={() => setCoverId(file.id)}>
              {coverId === file.id && <span className="type-caption absolute top-1 left-1 rounded-(--radius-pill) bg-(--point-purple) px-(--space-xs) text-(--text-inverse)">대표사진</span>}
              <ImageIcon className="size-4" />
            </button>
          ))}
          <label style={COVER_SLOT} className="type-caption cursor-pointer rounded-(--radius-sm) bg-(--bg-default)">
            <ImageIcon className="size-4" />사진 추가
            <input type="file" style={{ display: 'none' }} accept=".jpg,.png,.webp,.gif" />
          </label>
        </div>
      </section>
    </>
  );
}

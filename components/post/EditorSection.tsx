import { Bold, Code, ImageIcon, List, Type } from 'lucide-react';

type EditorSectionProps = {
  body: string;
  hasError: boolean;
  onChange: (body: string) => void;
};

const TOOLBAR = [
  { label: '제목', icon: Type },
  { label: '굵게', icon: Bold },
  { label: '목록', icon: List },
  { label: '링크', icon: Code },
  { label: '이미지 삽입', icon: ImageIcon },
];

export function EditorSection({ body, hasError, onChange }: EditorSectionProps) {
  return (
    <section>
      <div className={`overflow-hidden rounded-(--radius-md) border bg-(--bg-default) ${hasError ? 'border-(--point-error)' : 'border-transparent'}`}>
        <div className="type-caption flex flex-wrap items-center gap-(--space-sm) border-b border-(--border-default) px-(--space-sm) py-(--space-xs)">
          {TOOLBAR.map(({ label, icon: Icon }) => (
            <button key={label} type="button" className="flex items-center gap-1"><Icon className="size-3" />{label}</button>
          ))}
          <span className="ml-auto text-(--text-muted)">Tiptap Editor</span>
        </div>
        <textarea className="min-h-48 w-full p-(--space-sm) outline-none" aria-label="본문" placeholder="프로젝트 배경, 해결한 문제, 작업 과정과 회고를 자유롭게 작성해 보세요..." value={body} onChange={(event) => onChange(event.target.value)} />
      </div>
      {hasError && <p className="input-error-message">본문에 글이나 이미지를 하나 이상 넣어 주세요</p>}
    </section>
  );
}

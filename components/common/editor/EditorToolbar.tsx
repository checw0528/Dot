'use client';

import { useState } from 'react';
import { useEditorState, type Editor } from '@tiptap/react';
import { Bold, ImageIcon, Link2, List, Type } from 'lucide-react';

import { cn } from '@/lib/utils';

type EditorToolbarProps = {
  editor: Editor | null;
  onImageClick: () => void;
};

const BUTTON = 'flex cursor-pointer items-center gap-1 rounded-(--radius-sm) px-1.5 py-1';

export function EditorToolbar({ editor, onImageClick }: EditorToolbarProps) {
  const [link, setLink] = useState<string | null>(null);
  const [hasLinkError, setHasLinkError] = useState(false);
  const active = useEditorState({
    editor,
    selector: ({ editor: current }) => ({
      heading: current?.isActive('heading') ?? false,
      bold: current?.isActive('bold') ?? false,
      list: current?.isActive('bulletList') ?? false,
      link: current?.isActive('link') ?? false,
    }),
  });

  const handleLinkClick = () => {
    setHasLinkError(false);
    setLink(link === null ? (editor?.getAttributes('link').href ?? '') : null);
  };

  const handleLinkApply = () => {
    if (!editor || link === null) return;
    const typed = link.trim();
    const chain = editor.chain().focus().extendMarkRange('link');
    if (!typed) {
      chain.unsetLink().run();
      setLink(null);
      return;
    }
    const href = /^[a-z][a-z\d+.-]*:/i.test(typed) ? typed : `https://${typed}`;
    if (!/^https?:\/\//i.test(href) || !URL.canParse(href)) {
      setHasLinkError(true);
      return;
    }
    if (editor.state.selection.empty && !editor.isActive('link')) {
      chain.insertContent({ type: 'text', text: typed, marks: [{ type: 'link', attrs: { href } }] }).run();
    } else {
      chain.setLink({ href }).run();
    }
    setLink(null);
  };

  const items = [
    { label: '제목', icon: Type, isActive: active?.heading, run: () => editor?.chain().focus().toggleHeading({ level: 2 }).run() },
    { label: '굵게', icon: Bold, isActive: active?.bold, run: () => editor?.chain().focus().toggleBold().run() },
    { label: '목록', icon: List, isActive: active?.list, run: () => editor?.chain().focus().toggleBulletList().run() },
    { label: '링크', icon: Link2, isActive: active?.link || link !== null, run: handleLinkClick },
  ];

  return (
    <div className="type-caption border-b border-(--border-default) px-(--space-sm) py-(--space-xs)">
      <div className="flex flex-wrap items-center gap-(--space-xs)">
        {items.map(({ label, icon: Icon, isActive, run }) => (
          <button
            key={label}
            type="button"
            aria-pressed={Boolean(isActive)}
            disabled={!editor}
            onClick={run}
            className={cn(BUTTON, isActive && 'bg-(--bg-sub) text-(--point-purple-dark)')}
          >
            <Icon className="size-3" />
            {label}
          </button>
        ))}
        <button type="button" disabled={!editor} onClick={onImageClick} className={BUTTON}>
          <ImageIcon className="size-3" />
          이미지 삽입
        </button>
      </div>
      {link !== null && (
        <div className="mt-(--space-xs) flex flex-wrap items-center gap-(--space-xs)">
          <input
            autoFocus
            type="url"
            aria-label="링크 주소"
            aria-invalid={hasLinkError}
            className="input max-w-96"
            placeholder="https://"
            value={link}
            onChange={(event) => setLink(event.target.value)}
            onKeyDown={(event) => {
              if (event.key === 'Enter') {
                event.preventDefault();
                handleLinkApply();
              }
              if (event.key === 'Escape') setLink(null);
            }}
          />
          <button type="button" className={cn(BUTTON, 'border border-(--border-default)')} onClick={handleLinkApply}>
            적용
          </button>
          {hasLinkError && <p className="input-error-message">http 또는 https 주소를 입력해 주세요.</p>}
        </div>
      )}
    </div>
  );
}

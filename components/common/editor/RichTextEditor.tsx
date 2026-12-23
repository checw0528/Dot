'use client';

import { useEffect, useRef } from 'react';
import Placeholder from '@tiptap/extension-placeholder';
import { EditorContent, useEditor, type Editor, type JSONContent } from '@tiptap/react';
import StarterKit from '@tiptap/starter-kit';

import { EditorToolbar } from './EditorToolbar';
import { PostImageNode } from './post-image-node';

import '@/styles/editor.css';

type RichTextEditorProps = {
  initialContent: JSONContent | null;
  placeholder: string;
  imageAccept: string;
  onReady: (editor: Editor | null) => void;
  onChange: (content: JSONContent) => void;
  onImageFiles: (files: File[]) => void;
};

export function RichTextEditor({
  initialContent,
  placeholder,
  imageAccept,
  onReady,
  onChange,
  onImageFiles,
}: RichTextEditorProps) {
  const fileRef = useRef<HTMLInputElement>(null);
  const filesHandlerRef = useRef(onImageFiles);
  useEffect(() => {
    filesHandlerRef.current = onImageFiles;
  }, [onImageFiles]);

  const editor = useEditor({
    immediatelyRender: false,
    extensions: [
      StarterKit.configure({
        heading: { levels: [2, 3] },
        link: { openOnClick: false, protocols: ['http', 'https'], defaultProtocol: 'https' },
      }),
      PostImageNode,
      Placeholder.configure({ placeholder }),
    ],
    content: initialContent,
    onUpdate: ({ editor: current }) => onChange(current.getJSON()),
    editorProps: {
      attributes: { 'aria-label': '본문', class: 'prose max-w-none' },
      handlePaste: (_view, event) => {
        const files = [...(event.clipboardData?.files ?? [])];
        if (files.length === 0) return false;
        filesHandlerRef.current(files);
        return true;
      },
      handleDrop: (_view, event) => {
        const files = [...(event.dataTransfer?.files ?? [])];
        if (files.length === 0) return false;
        event.preventDefault();
        filesHandlerRef.current(files);
        return true;
      },
    },
  });

  useEffect(() => {
    onReady(editor);
    return () => onReady(null);
  }, [editor, onReady]);

  return (
    <div className="rich-text-editor">
      <EditorToolbar editor={editor} onImageClick={() => fileRef.current?.click()} />
      <EditorContent editor={editor} />
      <input
        ref={fileRef}
        type="file"
        hidden
        multiple
        accept={imageAccept}
        onChange={(event) => {
          onImageFiles([...(event.target.files ?? [])]);
          event.target.value = '';
        }}
      />
    </div>
  );
}

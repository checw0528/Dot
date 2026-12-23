import type { Editor, JSONContent } from '@tiptap/react';

import { RichTextEditor } from '@/components/common/editor/RichTextEditor';
import { cn } from '@/lib/utils';

import { getTags, MAX_TAGS, type ContentNode } from './content';
import { POST_IMAGE_ACCEPT } from './image-rules';

type EditorSectionProps = {
  initialContent: ContentNode | null;
  content: ContentNode | null;
  error?: string;
  onReady: (editor: Editor | null) => void;
  onChange: (content: ContentNode) => void;
  onImageFiles: (files: File[]) => void;
};

const PLACEHOLDER =
  '프로젝트 배경, 해결한 문제, 작업 과정을 자유롭게 적어 주세요.\n#태그를 입력하면 게시글 태그로 저장돼요.';

export function EditorSection({
  initialContent,
  content,
  error,
  onReady,
  onChange,
  onImageFiles,
}: EditorSectionProps) {
  const tags = getTags(content);

  return (
    <section>
      <div
        className={cn(
          'overflow-hidden rounded-(--radius-md) border border-transparent bg-(--bg-default)',
          error && 'border-(--point-error)',
        )}
      >
        <RichTextEditor
          initialContent={initialContent}
          placeholder={PLACEHOLDER}
          imageAccept={POST_IMAGE_ACCEPT}
          onReady={onReady}
          // 에디터가 만드는 JSON은 항상 type이 있는 노드라 ContentNode로 봅니다.
          onChange={(json: JSONContent) => onChange(json as ContentNode)}
          onImageFiles={onImageFiles}
        />
        <p className="type-caption border-t border-(--border-default) px-(--space-sm) py-(--space-xs) text-(--text-muted)">
          태그 {tags.length} / {MAX_TAGS}개{' '}
          <span className="text-(--point-functional)">
            {tags.map((tag) => `#${tag}`).join(' ')}
          </span>
        </p>
      </div>
      {error && <p className="input-error-message">{error}</p>}
    </section>
  );
}

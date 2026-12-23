import type { Json } from '@/types/database.types';

// Tiptap 본문(JSON)을 다루는 함수. 브라우저와 서버가 같은 규칙을 씁니다.
export type ContentMark = { type: string; attrs?: Record<string, Json> };
export type ContentNode = {
  type: string;
  text?: string;
  attrs?: Record<string, Json>;
  marks?: ContentMark[];
  content?: ContentNode[];
};

export const MAX_TAGS = 10;
export const MAX_TAG_LENGTH = 20;

const INLINE_TYPES = new Set(['text', 'hardBreak']);
// #부터 띄어쓰기·줄바꿈 전까지가 태그 1개이고, 한글·영문·숫자·밑줄만 인정합니다.
const TAG_REGEX = /(?<=^|\s)#([\w가-힣ㄱ-ㅎㅏ-ㅣ]+)(?=\s|$)/g;

export function getContentText(node: ContentNode | null, skipCode = false): string {
  if (!node) return '';
  if (node.type === 'text') return node.text ?? '';
  if (node.type === 'hardBreak') return '\n';
  if (skipCode && node.type === 'codeBlock') return '';
  const children = node.content ?? [];
  const separator = children.every((child) => INLINE_TYPES.has(child.type)) ? '' : '\n';
  return children.map((child) => getContentText(child, skipCode)).join(separator);
}

export function getImageIds(node: ContentNode | null): string[] {
  const ids = new Set<string>();
  const visit = (current: ContentNode) => {
    if (current.type === 'image' && typeof current.attrs?.imageId === 'string') {
      ids.add(current.attrs.imageId);
    }
    current.content?.forEach(visit);
  };
  if (node) visit(node);
  return [...ids];
}

export function hasMeaningfulContent(node: ContentNode | null) {
  return getContentText(node).trim() !== '' || getImageIds(node).length > 0;
}

export function getTags(node: ContentNode | null): string[] {
  const tags = new Map<string, string>();
  for (const [, tag] of getContentText(node, true).matchAll(TAG_REGEX)) {
    if (!tags.has(tag.toLowerCase())) tags.set(tag.toLowerCase(), tag);
  }
  return [...tags.values()];
}

export function getTagError(node: ContentNode | null) {
  const tags = getTags(node);
  if (tags.length > MAX_TAGS)
    return `태그는 최대 ${MAX_TAGS}개까지 쓸 수 있어요. (지금 ${tags.length}개)`;
  const longTag = tags.find((tag) => tag.length > MAX_TAG_LENGTH);
  return longTag ? `태그는 ${MAX_TAG_LENGTH}자까지 쓸 수 있어요. (#${longTag})` : null;
}

export function isSafeLink(href: unknown): href is string {
  return typeof href === 'string' && /^(https?:\/\/|mailto:)/i.test(href);
}

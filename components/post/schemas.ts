import { z } from 'zod';

import {
  getImageIds,
  getTagError,
  hasMeaningfulContent,
  isSafeLink,
  type ContentNode,
} from './content';
import { MAX_POST_IMAGES } from './image-rules';

export const MAX_TITLE_LENGTH = 60;
export const MAX_CUSTOM_TOOLS = 5;
export const MAX_TOOL_LENGTH = 20;

const NODE_TYPES = [
  'doc',
  'paragraph',
  'text',
  'heading',
  'bulletList',
  'orderedList',
  'listItem',
  'blockquote',
  'codeBlock',
  'hardBreak',
  'horizontalRule',
  'image',
] as const;
const MARK_TYPES = ['bold', 'italic', 'strike', 'underline', 'code', 'link'] as const;

const attrsSchema = z.record(z.string(), z.json());
const markSchema = z
  .object({ type: z.enum(MARK_TYPES), attrs: attrsSchema.optional() })
  .refine((mark) => mark.type !== 'link' || isSafeLink(mark.attrs?.href), {
    error: '링크는 http 또는 https 주소만 쓸 수 있어요.',
  });
const nodeSchema: z.ZodType<ContentNode> = z.lazy(() =>
  z
    .object({
      type: z.enum(NODE_TYPES),
      text: z.string().optional(),
      attrs: attrsSchema.optional(),
      marks: z.array(markSchema).optional(),
      content: z.array(nodeSchema).optional(),
    })
    .refine((node) => node.type !== 'image' || z.uuid().safeParse(node.attrs?.imageId).success, {
      error: '본문 이미지를 확인해 주세요.',
    }),
);

export const draftSchema = z.object({
  title: z
    .string()
    .trim()
    .max(MAX_TITLE_LENGTH, { error: `제목은 ${MAX_TITLE_LENGTH}자까지 쓸 수 있어요.` }),
  categoryId: z.number().int().positive().nullable(),
  workTypeId: z.number().int().positive().nullable(),
  content: nodeSchema
    .refine((node) => node.type === 'doc', { error: '본문을 읽지 못했어요.' })
    .refine((node) => getImageIds(node).length <= MAX_POST_IMAGES, {
      error: `이미지는 최대 ${MAX_POST_IMAGES}장까지 넣을 수 있어요.`,
    })
    .nullable(),
  visibility: z.enum(['public', 'private']),
  toolIds: z.array(z.number().int().positive()).max(100),
  customTools: z
    .array(
      z
        .string()
        .trim()
        .min(1)
        .max(MAX_TOOL_LENGTH, { error: `도구 이름은 ${MAX_TOOL_LENGTH}자까지 쓸 수 있어요.` }),
    )
    .max(MAX_CUSTOM_TOOLS, { error: `직접 추가는 최대 ${MAX_CUSTOM_TOOLS}개까지 가능해요.` }),
  thumbnailImageId: z.uuid().nullable(),
});

// 게시할 때만 필수 입력을 검사합니다. 임시저장은 비어 있어도 됩니다.
export const publishSchema = draftSchema.superRefine((values, context) => {
  const addIssue = (path: string, message: string) =>
    context.addIssue({ code: 'custom', path: [path], message });

  if (!values.title) addIssue('title', '제목을 입력해 주세요.');
  if (!values.categoryId) addIssue('categoryId', '카테고리를 선택해 주세요.');
  if (!values.workTypeId) addIssue('workTypeId', '작업 유형을 선택해 주세요.');
  if (!hasMeaningfulContent(values.content)) {
    addIssue('content', '본문에 글이나 이미지를 하나 이상 넣어 주세요.');
  }
  const tagError = getTagError(values.content);
  if (tagError) addIssue('content', tagError);
});

export const savePostSchema = z.object({
  postId: z.number().int().positive().nullable(),
  mode: z.enum(['draft', 'publish']),
});

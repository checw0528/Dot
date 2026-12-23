import { z } from 'zod';

import { SUSPENSION_DURATIONS } from './suspension';

export const MAX_REASON_LENGTH = 200;
export const MAX_TOOL_NAME_LENGTH = 50;

export const userIdSchema = z.uuid();
export const idSchema = z.number().int().positive();
export const roleSchema = z.enum(['user', 'admin']);
export const visibilitySchema = z.enum(['public', 'private']);

export const suspensionSchema = z.object({
  userId: userIdSchema,
  duration: z.enum(SUSPENSION_DURATIONS, { error: '정지 기간을 선택해 주세요.' }),
  reason: z
    .string()
    .trim()
    .min(1, { error: '정지 사유를 입력해 주세요.' })
    .max(MAX_REASON_LENGTH, { error: `정지 사유는 ${MAX_REASON_LENGTH}자까지 입력할 수 있어요.` }),
});

export const commentContentSchema = z
  .string()
  .trim()
  .min(1, { error: '댓글 내용을 입력해 주세요.' });

export const toolSchema = z.object({
  name: z
    .string()
    .trim()
    .min(1, { error: '도구명을 입력해 주세요.' })
    .max(MAX_TOOL_NAME_LENGTH, {
      error: `도구명은 ${MAX_TOOL_NAME_LENGTH}자까지 입력할 수 있어요.`,
    }),
  categoryIds: z.array(idSchema).min(1, { error: '소속 분야를 1개 이상 선택해 주세요.' }),
  isActive: z.boolean(),
  sortOrder: z.number().int(),
});

export type ToolInput = z.infer<typeof toolSchema>;

export const toolChangesSchema = z.array(toolSchema.extend({ id: idSchema }));

export type ToolChange = z.infer<typeof toolChangesSchema>[number];

// admin_search_all이 돌려주는 JSON
export const searchResponseSchema = z.object({
  counts: z.object({
    all: z.number(),
    users: z.number(),
    posts: z.number(),
    comments: z.number(),
  }),
  users: z.array(
    z.object({
      id: z.string(),
      nickname: z.string().nullable(),
      email: z.string().nullable(),
      role: z.string(),
      status: z.enum(['active', 'suspended', 'withdrawn']),
      suspended_duration: z.string().nullable(),
      post_count: z.number(),
      created_at: z.string(),
    }),
  ),
  posts: z.array(
    z.object({
      id: z.number(),
      title: z.string().nullable(),
      status: z.string(),
      visibility: z.string(),
      category_name: z.string().nullable(),
      work_type_name: z.string().nullable(),
      author_nickname: z.string().nullable(),
      author_is_suspended: z.boolean().nullable(),
      created_at: z.string(),
    }),
  ),
  comments: z.array(
    z.object({
      id: z.number(),
      post_title: z.string().nullable(),
      parent_id: z.number().nullable(),
      content: z.string(),
      is_edited: z.boolean(),
      author_nickname: z.string().nullable(),
      created_at: z.string(),
    }),
  ),
});

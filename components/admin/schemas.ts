import { z } from 'zod';

import { SUSPENSION_DURATIONS } from './suspension';

export const MAX_REASON_LENGTH = 200;
export const MAX_TOOL_NAME_LENGTH = 50;

export const MAX_SETTING_NAME_LENGTH = 20;
export const MAX_SLUG_LENGTH = 50;

export const userIdSchema = z.uuid();
export const idSchema = z.number().int().positive();
export const roleSchema = z.enum(['user', 'admin']);
export const deleteTargetSchema = z.enum(['category', 'workType', 'tool']);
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

// 카테고리와 작업 유형
const settingNameSchema = z
  .string()
  .trim()
  .min(1, { error: '이름을 입력해 주세요.' })
  .max(MAX_SETTING_NAME_LENGTH, {
    error: `이름은 ${MAX_SETTING_NAME_LENGTH}자까지 입력할 수 있어요.`,
  });

export const newSettingSchema = z.object({
  name: settingNameSchema,
  slug: z
    .string()
    .trim()
    .max(MAX_SLUG_LENGTH, { error: `주소는 ${MAX_SLUG_LENGTH}자까지 입력할 수 있어요.` })
    .regex(/^[a-z0-9]+(-[a-z0-9]+)*$/, {
      error: '주소는 영어 소문자, 숫자, 하이픈(-)으로 입력해 주세요.',
    })
    .refine((slug) => slug !== 'all', { error: "'all'은 전체 목록 주소라서 쓸 수 없어요." }),
});

export type NewSettingInput = z.infer<typeof newSettingSchema>;

// 저장하지 않은 변경 내용. 새 항목은 음수 id로 구분한다
const newIdSchema = z.number().int().negative();
const sortOrderSchema = z.number().int().positive();
const removedSchema = z.array(z.object({ id: idSchema, name: z.string() }));

const settingChangesSchema = z.object({
  removed: removedSchema,
  changed: z.array(z.object({ id: idSchema, name: settingNameSchema, sortOrder: sortOrderSchema })),
  added: z.array(newSettingSchema.extend({ id: newIdSchema, sortOrder: sortOrderSchema })),
});

export type SettingChangeSet = z.infer<typeof settingChangesSchema>;

export const categorySettingsSchema = z.object({
  category: settingChangesSchema,
  workType: settingChangesSchema,
  tool: z.object({
    removed: removedSchema,
    changed: z.array(toolSchema.extend({ id: idSchema })),
    added: z.array(toolSchema.extend({ id: newIdSchema })),
  }),
});

export type CategorySettingsInput = z.infer<typeof categorySettingsSchema>;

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

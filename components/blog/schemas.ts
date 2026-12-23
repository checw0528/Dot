import { z } from 'zod';

export const MAX_INTRODUCTION = 1000;
export const MAX_CAREERS = 10;
export const MAX_SKILL_GROUPS = 5;
export const MAX_SKILLS = 30;
export const MAX_LINKS = 5;

const shortText = (max: number) =>
  z
    .string()
    .trim()
    .max(max, { error: `${max}자까지 쓸 수 있어요.` });

// jsonb 컬럼의 키 이름. DB 검증 함수(validate_blog_*)가 기대하는 이름과 같아야 저장됩니다.
export const careersSchema = z
  .array(
    z.object({
      period: z
        .string()
        .trim()
        .regex(/^\d{4}\.(0[1-9]|1[0-2])$/, { error: '이력 날짜는 2026.03 형식으로 적어 주세요.' }),
      content: shortText(200).min(1, { error: '이력 내용을 입력해 주세요.' }),
    }),
  )
  .max(MAX_CAREERS, { error: `이력은 최대 ${MAX_CAREERS}개까지 입력할 수 있어요.` });

export const skillGroupsSchema = z
  .array(
    z.object({
      group: shortText(30).min(1, { error: '스킬 그룹 이름을 입력해 주세요.' }),
      skills: z.array(shortText(50).min(1)).min(1, { error: '스킬을 하나 이상 입력해 주세요.' }),
    }),
  )
  .max(MAX_SKILL_GROUPS, { error: `스킬 그룹은 최대 ${MAX_SKILL_GROUPS}개까지 입력할 수 있어요.` })
  .refine((groups) => groups.reduce((sum, group) => sum + group.skills.length, 0) <= MAX_SKILLS, {
    error: `스킬은 모든 그룹을 합쳐 최대 ${MAX_SKILLS}개까지 입력할 수 있어요.`,
  });

export const externalLinksSchema = z
  .array(
    z.object({
      label: shortText(30).min(1, { error: '링크 이름을 입력해 주세요.' }),
      url: z.url({
        protocol: /^https?$/,
        error: '링크는 http:// 또는 https://로 시작하는 주소만 쓸 수 있어요.',
      }),
    }),
  )
  .max(MAX_LINKS, { error: `링크는 최대 ${MAX_LINKS}개까지 입력할 수 있어요.` });

export const blogProfileSchema = z.object({
  headline: shortText(100),
  introduction: z
    .string()
    .trim()
    .max(MAX_INTRODUCTION, { error: '자기소개는 최대 1,000자까지 입력할 수 있어요.' }),
  namecardName: shortText(30),
  namecardHandle: shortText(30),
  namecardEducation: shortText(100),
  namecardTargetJob: shortText(100),
  namecardImagePath: z.string().max(300).nullable(),
  careers: careersSchema,
  skillGroups: skillGroupsSchema,
  externalLinks: externalLinksSchema,
  contactEmail: z.union([
    z.literal(''),
    z
      .string()
      .trim()
      .pipe(z.email({ error: '이메일 주소를 확인해 주세요.' })),
  ]),
  contactMessage: shortText(200),
});

export type BlogProfile = z.infer<typeof blogProfileSchema>;

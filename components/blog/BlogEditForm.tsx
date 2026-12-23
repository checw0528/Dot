'use client';

import { useEffect, useState, type FormEvent } from 'react';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import { Check, ImagePlus, X } from 'lucide-react';

import { ConfirmDialog } from '@/components/common/ConfirmDialog';
import { showPageToast } from '@/components/post/Toast';
import { useLeaveGuard } from '@/components/post/useLeaveGuard';
import { MAX_IMAGE_SIZE, PUBLIC_IMAGE_BUCKET } from '@/lib/constants';
import { getPublicImageUrl } from '@/lib/public-image';
import { ROUTES } from '@/lib/routes';
import { createClient } from '@/lib/supabase/client';

import { saveBlogProfile } from './actions';
import { BlogNav } from './BlogNav';
import {
  blogProfileSchema,
  MAX_CAREERS,
  MAX_INTRODUCTION,
  MAX_LINKS,
  MAX_SKILL_GROUPS,
  MAX_SKILLS,
  type BlogProfile,
} from './schemas';

export type BlogEditFormProps = {
  ownerId: string;
  nickname: string;
  profile: BlogProfile;
  isReadable: boolean;
};
type FieldErrors = Record<string, string[] | undefined>;
type TextKey = {
  [Key in keyof BlogProfile]: BlogProfile[Key] extends string ? Key : never;
}[keyof BlogProfile];

const NAMECARD_TYPES: Record<string, string> = {
  'image/jpeg': 'jpg',
  'image/png': 'png',
  'image/webp': 'webp',
};
const LINK_HINTS = [
  { name: 'GitHub', url: '예: https://github.com/아이디' },
  { name: 'LinkedIn', url: '예: https://linkedin.com/in/아이디' },
  { name: 'Instagram', url: '예: https://instagram.com/아이디' },
  { name: '이력서/노션', url: '노션·이력서 URL을 입력하세요' },
  { name: '링크명', url: 'https://' },
];
const SKILL_HINTS = [
  'React, Next.js, TypeScript',
  'REST API, Supabase, PostgreSQL',
  'Playwright, Vitest',
  'Git, GitHub, Figma',
  'Photoshop, Illustrator',
];
const SECTIONS = [
  { id: 'intro', label: '소개' },
  { id: 'profile', label: '프로필' },
  { id: 'contact', label: '연락하기' },
];

const splitSkills = (text: string) => [
  ...new Set(
    text
      .split(',')
      .map((skill) => skill.trim())
      .filter(Boolean),
  ),
];
const fill = <Row,>(rows: Row[], length: number, emptyRow: Row) =>
  Array.from({ length: Math.max(length, rows.length) }, (_, index) => rows[index] ?? emptyRow);

export function BlogEditForm({ ownerId, nickname, profile, isReadable }: BlogEditFormProps) {
  const router = useRouter();
  const [texts, setTexts] = useState(profile);
  const [careers, setCareers] = useState(() =>
    fill(profile.careers, 3, { period: '', content: '' }).map((career, id) => ({
      id,
      ...career,
    })),
  );
  const [links, setLinks] = useState(() =>
    fill(profile.externalLinks, MAX_LINKS, { label: '', url: '' }),
  );
  const [groups, setGroups] = useState(() =>
    fill(
      profile.skillGroups.map((group) => ({ name: group.group, text: group.skills.join(', ') })),
      MAX_SKILL_GROUPS,
      { name: '', text: '' },
    ),
  );
  const [image, setImage] = useState<{ file: File; url: string } | null>(null);
  const [imageError, setImageError] = useState<string | null>(null);
  const [fieldErrors, setFieldErrors] = useState<FieldErrors>({});
  const [message, setMessage] = useState<string | null>(
    isReadable
      ? null
      : '저장된 이력·스킬·링크를 읽지 못했어요. 내용이 지워지지 않도록 저장을 막았어요.',
  );
  const [isSaving, setIsSaving] = useState(false);
  const [pendingLeave, setPendingLeave] = useState<{ leave: () => void } | null>(null);
  const snapshot = JSON.stringify([texts, careers, links, groups]);
  const [savedSnapshot] = useState(snapshot);
  const isDirty = image !== null || snapshot !== savedSnapshot;
  const allowLeave = useLeaveGuard(isDirty, (leave) => setPendingLeave({ leave }));
  const blogHref = ROUTES.blog(nickname);
  const skillCount = groups.reduce((sum, group) => sum + splitSkills(group.text).length, 0);
  const imageUrl =
    image?.url ?? (texts.namecardImagePath && getPublicImageUrl(texts.namecardImagePath));

  useEffect(() => {
    if (!image) return;
    return () => URL.revokeObjectURL(image.url);
  }, [image]);

  const handleImageChange = (file: File | undefined) => {
    if (!file) return;
    if (!(file.type in NAMECARD_TYPES))
      return setImageError('jpg, png, webp 형식만 올릴 수 있어요.');
    if (file.size > MAX_IMAGE_SIZE) return setImageError('이미지는 10MB까지 올릴 수 있어요.');
    setImageError(null);
    setImage({ file, url: URL.createObjectURL(file) });
  };

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault();
    if (!isReadable || isSaving) return;
    const nextProfile: BlogProfile = {
      ...texts,
      careers: careers
        .filter((career) => career.period.trim() || career.content.trim())
        .map(({ period, content }) => ({ period, content })),
      externalLinks: links.filter((link) => link.label.trim() || link.url.trim()),
      skillGroups: groups
        .filter((group) => group.name.trim() || group.text.trim())
        .map((group) => ({ group: group.name, skills: splitSkills(group.text) })),
    };
    const parsed = blogProfileSchema.safeParse(nextProfile);
    if (!parsed.success) {
      const errors: FieldErrors = {};
      parsed.error.issues.forEach((issue) => {
        const key = String(issue.path[0]);
        errors[key] = [...(errors[key] ?? []), issue.message];
      });
      setFieldErrors(errors);
      setMessage('입력값을 확인해 주세요.');
      return;
    }

    setFieldErrors({});
    setMessage(null);
    setIsSaving(true);
    try {
      const storage = createClient().storage.from(PUBLIC_IMAGE_BUCKET);
      let uploadedPath: string | null = null;
      if (image) {
        uploadedPath = `${ownerId}/namecard-${crypto.randomUUID()}.${NAMECARD_TYPES[image.file.type]}`;
        const { error } = await storage.upload(uploadedPath, image.file, {
          contentType: image.file.type,
        });
        if (error) {
          console.error('[BlogEditForm]', error);
          setMessage('네임카드 이미지를 올리지 못했어요. 다시 시도해 주세요.');
          return;
        }
      }
      const result = await saveBlogProfile(ownerId, {
        ...parsed.data,
        namecardImagePath: uploadedPath ?? parsed.data.namecardImagePath,
      });
      if (!result.ok) {
        if (uploadedPath) await storage.remove([uploadedPath]);
        setFieldErrors(result.fieldErrors ?? {});
        setMessage(result.message);
        return;
      }
      showPageToast('블로그 소개를 저장했어요.');
      allowLeave(() => router.push(blogHref));
    } catch {
      setMessage('저장하지 못했어요. 네트워크를 확인하고 다시 시도해 주세요.');
    } finally {
      setIsSaving(false);
    }
  };

  const error = (key: keyof BlogProfile) =>
    fieldErrors[key] && (
      <div className="dtb-err" role="alert">
        ⓘ {fieldErrors[key][0]}
      </div>
    );
  const input = (key: TextKey, label: string, placeholder: string, className = '') => (
    <label>
      {label}
      <input
        className={`${className} ${fieldErrors[key] ? 'dtb-bad' : ''}`}
        placeholder={placeholder}
        value={texts[key]}
        onChange={(event) => setTexts({ ...texts, [key]: event.target.value })}
      />
      {error(key)}
    </label>
  );

  return (
    <form
      className="dtb-wrap"
      style={{ maxWidth: 1136 }}
      noValidate
      onSubmit={handleSubmit}
      onKeyDown={(event) => {
        if (event.key === 'Enter' && event.target instanceof HTMLInputElement)
          event.preventDefault();
      }}
    >
      <BlogNav backHref={blogHref} backLabel="블로그 홈" sections={SECTIONS} />
      <div className="dtb-right">
        <span className="dtb-tag">수정 모드</span>
        <button type="submit" className="dtb-purple" disabled={isSaving || !isReadable}>
          <Check /> {isSaving ? '저장 중...' : '수정완료'}
        </button>
      </div>
      {message && (
        <div className="dtb-err" role="alert">
          ⓘ {message}
        </div>
      )}
      <br />
      <div className="dtb-box" id="intro">
        {input(
          'headline',
          '한 줄 소개 제목',
          '방문자에게 가장 먼저 보여줄 한 줄 소개를 적어주세요 (예: 복잡한 사용자 흐름을 단정하게 정리하는 프로덕트 디자이너입니다.)',
          'dtb-lg',
        )}
        <label>
          자기소개{' '}
          <span style={{ float: 'right', fontWeight: 400 }}>
            {texts.introduction.length.toLocaleString('ko-KR')} / 1,000자
          </span>
          <textarea
            className={texts.introduction.length > MAX_INTRODUCTION ? 'dtb-bad' : ''}
            value={texts.introduction}
            onChange={(event) => setTexts({ ...texts, introduction: event.target.value })}
            placeholder="문제 해결 방식, 관심 있는 디자인/개발 분야, 실전 프로젝트에서 얻은 인사이트 등 나를 소개하는 글을 최대 1,000자까지 자유롭게 작성해 주세요."
          />
        </label>
        {texts.introduction.length > MAX_INTRODUCTION ? (
          <div className="dtb-err">ⓘ 자기소개는 최대 1,000자까지 입력할 수 있어요.</div>
        ) : (
          error('introduction')
        )}
      </div>

      <div className="dtb-head" id="profile">
        <h3>프로필 네임카드</h3>
        <small>네임카드 · 주요 이력(최대 10개) · 링크</small>
      </div>
      <div className="dtb-box dtb-edit">
        <div>
          <label className="dtb-upload">
            {imageUrl ? (
              <Image src={imageUrl} alt="네임카드 이미지 미리보기" fill unoptimized />
            ) : (
              <>
                <ImagePlus />
                <b>프로필 이미지 업로드</b>jpg · png · webp, 최대 10MB
              </>
            )}
            <input
              type="file"
              className="sr-only"
              accept=".jpg,.jpeg,.png,.webp"
              onChange={(event) => {
                handleImageChange(event.target.files?.[0]);
                event.target.value = '';
              }}
            />
          </label>
          {imageUrl && (
            <button
              type="button"
              className="dtb-add"
              onClick={() => {
                setImage(null);
                setTexts({ ...texts, namecardImagePath: null });
              }}
            >
              이미지 지우기
            </button>
          )}
          {imageError && (
            <div className="dtb-err" role="alert">
              ⓘ {imageError}
            </div>
          )}
        </div>
        <div style={{ flex: 1 }}>
          <div className="dtb-two">
            {input('namecardName', '이름', '이름 또는 닉네임을 적어주세요 (예: 김서연)', 'dtb-lg')}
            {input('namecardHandle', '아이디', '@아이디를 적어주세요 (예: @seoyeon_ux)')}
            {input('namecardEducation', '학력 · 학과', '학교, 전공 및 학년/소속을 적어주세요')}
            {input('namecardTargetJob', '희망 직무 · 목표', '목표 직무나 희망 분야를 적어주세요')}
          </div>
          <div className="dtb-head" style={{ margin: '28px 0 8px' }}>
            <b>
              주요 이력 {careers.length} / {MAX_CAREERS}개
            </b>
            <button
              type="button"
              className="dtb-add"
              disabled={careers.length >= MAX_CAREERS}
              onClick={() => setCareers([...careers, { id: Date.now(), period: '', content: '' }])}
            >
              + 이력 추가 (최대 10개)
            </button>
          </div>
          {careers.map((career) => {
            const update = (patch: Partial<typeof career>) =>
              setCareers(
                careers.map((item) => (item.id === career.id ? { ...item, ...patch } : item)),
              );
            return (
              <div className="dtb-row" key={career.id}>
                <input
                  aria-label="이력 연월"
                  placeholder="YYYY.MM"
                  value={career.period}
                  onChange={(event) => update({ period: event.target.value })}
                />
                <input
                  aria-label="이력 내용"
                  placeholder="주요 활동·프로젝트명 및 역할을 적어주세요 (예: 2조 닷 디자인 시스템 구축)"
                  value={career.content}
                  onChange={(event) => update({ content: event.target.value })}
                />
                <button
                  type="button"
                  aria-label="이력 삭제"
                  onClick={() => setCareers(careers.filter((item) => item.id !== career.id))}
                >
                  <X />
                </button>
              </div>
            );
          })}
          {error('careers')}
          <span className="dtb-lab">연결된 링크</span>
          <div className="dtb-two">
            {LINK_HINTS.map((hint, index) => {
              const update = (patch: Partial<(typeof links)[number]>) =>
                setLinks(
                  links.map((item, linkIndex) =>
                    linkIndex === index ? { ...item, ...patch } : item,
                  ),
                );
              return (
                <div className="dtb-row" key={hint.name}>
                  <input
                    aria-label={`링크 ${index + 1} 이름`}
                    placeholder={hint.name}
                    value={links[index].label}
                    onChange={(event) => update({ label: event.target.value })}
                  />
                  <input
                    aria-label={`링크 ${index + 1} 주소`}
                    placeholder={hint.url}
                    value={links[index].url}
                    onChange={(event) => update({ url: event.target.value })}
                    // 주소만 적으면 예시 이름을 링크 이름으로 채웁니다.
                    onBlur={() => {
                      if (links[index].url.trim() && !links[index].label.trim() && index < 4)
                        update({ label: hint.name });
                    }}
                  />
                </div>
              );
            })}
          </div>
          {error('externalLinks')}
        </div>
      </div>

      <div className="dtb-box">
        <h2>SKILLS</h2>
        <div className="dtb-head">
          <span>
            스킬은 모두 합쳐 {MAX_SKILLS}개까지 입력할 수 있어요 (지금 {skillCount}개)
          </span>
          <span>보유한 스킬을 쉼표(,)로 구분해 직접 입력해 주세요</span>
        </div>
        {SKILL_HINTS.map((hint, index) => {
          const update = (patch: Partial<(typeof groups)[number]>) =>
            setGroups(
              groups.map((item, groupIndex) =>
                groupIndex === index ? { ...item, ...patch } : item,
              ),
            );
          return (
            <div className="dtb-sk" key={hint}>
              <input
                aria-label={`스킬 그룹 ${index + 1}`}
                placeholder="스킬 그룹을 입력해 주세요"
                value={groups[index].name}
                onChange={(event) => update({ name: event.target.value })}
              />
              <div>
                <input
                  aria-label={`스킬 그룹 ${index + 1}의 스킬`}
                  className={skillCount > MAX_SKILLS ? 'dtb-bad' : ''}
                  placeholder="스킬을 쉼표(,)로 구분해 입력해 주세요"
                  value={groups[index].text}
                  onChange={(event) => update({ text: event.target.value })}
                />
                <p>예시: {hint}</p>
              </div>
            </div>
          );
        })}
        {skillCount > MAX_SKILLS ? (
          <div className="dtb-err">
            ⓘ 스킬은 모든 그룹을 합쳐 최대 {MAX_SKILLS}개까지 입력할 수 있어요.
          </div>
        ) : (
          error('skillGroups')
        )}
      </div>

      <div className="dtb-box" id="contact">
        <div className="dtb-head">
          <h3>Contact</h3>
          <small>이메일을 비워 두면 연락하기 영역이 보이지 않아요</small>
        </div>
        {input(
          'contactMessage',
          '안내 문구',
          '협업 제안이나, 포트폴리오 관련 문의가 있으시다면 편하게 연락해 주세요.',
        )}
        {input(
          'contactEmail',
          '연락용 이메일',
          '이메일 복사하기 버튼에 연결할 이메일 주소를 입력하세요 (예: seoyeon.ux@dot.kr)',
        )}
      </div>
      {pendingLeave && (
        <ConfirmDialog
          title="저장하지 않은 내용이 사라져요"
          description="지금 나가면 수정한 블로그 소개가 저장되지 않아요. 저장하려면 '수정완료'를 눌러 주세요."
          confirmLabel="저장 안 하고 나가기"
          onConfirm={() => {
            setPendingLeave(null);
            allowLeave(pendingLeave.leave);
          }}
          onClose={() => setPendingLeave(null)}
        />
      )}
    </form>
  );
}

import { ChevronDown } from 'lucide-react';

import { FieldError } from '@/components/auth/FieldError';
import { ProfileImage } from '@/components/common/ProfileImage';

import { ImagePicker } from './ImagePicker';
import { PanelHeader } from './PanelHeader';
import { ProfileNicknameField } from './ProfileNicknameField';
import { GRADE_OPTIONS } from './schemas';
import { TextField } from './TextField';

import type { ChangeEvent, SubmitEvent } from 'react';
import type { ProfileFieldErrors, ProfileInfo } from './types';
import type { ProfileImageField } from './useProfileImage';

type BasicInfoPanelProps = {
  formId: string; // 저장 버튼이 폼 밖에 있어서 id로 연결한다
  profile: ProfileInfo;
  avatar: ProfileImageField;
  fieldErrors: ProfileFieldErrors;
  onFieldErrorChange: (name: string, messages: string[] | undefined) => void;
  onSubmit: (event: SubmitEvent<HTMLFormElement>) => void;
};

export function BasicInfoPanel({
  formId,
  profile,
  avatar,
  fieldErrors,
  onFieldErrorChange,
  onSubmit,
}: BasicInfoPanelProps) {
  // 고치기 시작한 칸의 오류만 지운다
  const handleChange = (event: ChangeEvent<HTMLFormElement>) => {
    onFieldErrorChange(event.target.name, undefined);
  };

  return (
    <form
      id={formId}
      method="post"
      noValidate
      onSubmit={onSubmit}
      onChange={handleChange}
      className="flex flex-col gap-(--space-md) text-(length:--fs-body-sub)"
    >
      <PanelHeader
        title="기본 정보 및 학력 · 희망 직무"
        description="개인 블로그와 게시글 작성자 카드에 표시되는 기본 프로필과 진로 정보예요."
      />

      <div className="flex items-center gap-(--space-sm)">
        <div className="relative size-20 shrink-0 overflow-hidden rounded-(--radius-pill) border border-(--border-default) bg-(--bg-sub)">
          <ProfileImage src={avatar.url} sizes="80px" />
        </div>
        <div className="flex flex-col gap-1">
          <p className="leading-5 font-bold">프로필 이미지</p>
          <div className="flex flex-wrap gap-(--space-xs) text-(length:--fs-caption) leading-4 font-medium">
            <ImagePicker
              label="프로필 사진 변경"
              onSelect={avatar.select}
              className="flex h-6.5 cursor-pointer items-center rounded-(--radius-sm) border border-(--border-default) px-(--space-sm)"
            >
              사진 변경
            </ImagePicker>
            <button
              type="button"
              onClick={avatar.reset}
              className="cursor-pointer px-(--space-xs) text-(--text-sub)"
            >
              기본 이미지로 되돌리기
            </button>
          </div>
          <FieldError id="avatar-error" message={avatar.error} />
        </div>
      </div>

      <ProfileNicknameField
        userId={profile.id}
        defaultValue={profile.nickname}
        errorMessage={fieldErrors.nickname?.[0]}
        onErrorChange={(messages) => onFieldErrorChange('nickname', messages)}
      />

      <div className="max-w-170">
        <TextField
          label="한줄 소개"
          name="bio"
          defaultValue={profile.bio}
          placeholder="예: 사용자 문제를 구조화하고 검증하는 과정을 기록해요."
          errorMessage={fieldErrors.bio?.[0]}
        />
      </div>

      <div className="grid max-w-170 gap-(--space-sm) border-t border-(--border-default) pt-(--space-sm) sm:grid-cols-2">
        <TextField
          label="학교 · 전공"
          name="schoolMajor"
          defaultValue={`${profile.school} ${profile.major}`.trim()}
          placeholder="예: 한국대학교 시각디자인"
          errorMessage={fieldErrors.schoolMajor?.[0]}
        />
        <label className="flex flex-col gap-1">
          <span className="leading-5 font-bold">학년 · 상태</span>
          <span className="relative">
            <select
              name="gradeStatus"
              defaultValue={profile.gradeStatus}
              className="input cursor-pointer appearance-none"
            >
              <option value="">선택 안 함</option>
              {GRADE_OPTIONS.map((option) => (
                <option key={option}>{option}</option>
              ))}
            </select>
            <ChevronDown className="pointer-events-none absolute top-3.5 right-(--space-sm) size-4 text-(--text-muted)" />
          </span>
        </label>
        <TextField
          label="희망 분야"
          name="field"
          defaultValue={profile.field}
          placeholder="예: 디자인"
          errorMessage={fieldErrors.field?.[0]}
        />
        <TextField
          label="희망 직무"
          name="job"
          defaultValue={profile.job}
          placeholder="예: UX/UI 디자이너"
          errorMessage={fieldErrors.job?.[0]}
        />
      </div>
    </form>
  );
}

import { ChevronDown } from 'lucide-react';

import { PanelHeader } from './PanelHeader';
import { TextField } from './TextField';

import type { Profile } from './types';

type BasicInfoPanelProps = {
  profile: Profile;
};

const GRADE_OPTIONS = ['1학년 재학', '2학년 재학', '3학년 재학', '4학년 재학', '휴학', '졸업'];

export function BasicInfoPanel({ profile }: BasicInfoPanelProps) {
  return (
    <form className="flex flex-col gap-(--space-md) text-(length:--fs-body-sub)">
      <PanelHeader
        title="기본 정보 및 학력 · 희망 직무"
        description="개인 블로그와 게시글 작성자 카드에 표시되는 기본 프로필과 진로 정보예요."
      />

      <div className="flex items-center gap-(--space-sm)">
        <div className="size-20 shrink-0 rounded-(--radius-pill) border border-(--border-default) bg-(--bg-sub)" />
        <div className="flex flex-col gap-1">
          <p className="leading-5 font-bold">프로필 이미지</p>
          <div className="flex flex-wrap gap-(--space-xs) text-(length:--fs-caption) leading-4 font-medium">
            <button
              type="button"
              className="h-6.5 cursor-pointer rounded-(--radius-sm) border border-(--border-default) px-(--space-sm)"
            >
              사진 변경
            </button>
            <button type="button" className="cursor-pointer px-(--space-xs) text-(--text-sub)">
              기본 이미지로 되돌리기
            </button>
          </div>
        </div>
      </div>

      <div className="flex max-w-170 flex-col gap-1">
        <div className="flex items-end gap-(--space-xs)">
          <div className="flex-1">
            <TextField
              label="닉네임"
              name="nickname"
              defaultValue={profile.nickname}
              placeholder="예: seoyeon_ux"
            />
          </div>
          <button
            type="button"
            className="h-10.75 shrink-0 cursor-pointer rounded-(--radius-sm) bg-(--point-purple) px-5 text-(length:--fs-caption) leading-4 font-medium text-(--text-inverse)"
          >
            중복 확인
          </button>
        </div>
        <p className="text-(length:--fs-caption) leading-4 font-medium text-(--text-sub)">
          닉네임을 바꾸면 개인 블로그 주소(/users/닉네임)도 함께 바뀌어요.
        </p>
      </div>

      <div className="max-w-170">
        <TextField
          label="한줄 소개"
          name="bio"
          defaultValue={profile.bio}
          placeholder="예: 사용자 문제를 구조화하고 검증하는 과정을 기록해요."
        />
      </div>

      <div className="grid max-w-170 gap-(--space-sm) border-t border-(--border-default) pt-(--space-sm) sm:grid-cols-2">
        <TextField
          label="학교 · 전공"
          name="schoolMajor"
          defaultValue={`${profile.school} ${profile.major}`}
          placeholder="예: 한국대학교 시각디자인"
        />
        <label className="flex flex-col gap-1">
          <span className="leading-5 font-bold">학년 · 상태</span>
          <span className="relative">
            <select
              name="grade"
              defaultValue={`${profile.grade} 재학`}
              className="input cursor-pointer appearance-none"
            >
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
        />
        <TextField
          label="희망 직무"
          name="job"
          defaultValue={profile.job}
          placeholder="예: UX/UI 디자이너"
        />
      </div>
    </form>
  );
}

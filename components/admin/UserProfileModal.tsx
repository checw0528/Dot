'use client';

import { useState } from 'react';
import { clsx } from 'clsx';
import { X } from 'lucide-react';

import { FieldError } from '@/components/auth/FieldError';
import { BasicInfoPanel } from '@/components/mypage/BasicInfoPanel';
import { DecoratePanel } from '@/components/mypage/DecoratePanel';
import { Modal } from '@/components/mypage/Modal';
import { useProfileForm } from '@/components/mypage/useProfileForm';

import { saveUserProfile } from './user-actions';

import type { ProfileInfo } from '@/components/mypage/types';

type UserProfileModalProps = {
  profile: ProfileInfo;
  onSaved: () => void;
  onClose: () => void;
};

const TABS = [
  { id: 'basic', label: '기본 정보' },
  { id: 'decorate', label: '프로필 꾸미기' },
] as const;

const FORM_ID = 'user-profile-form';

export function UserProfileModal({ profile, onSaved, onClose }: UserProfileModalProps) {
  const [activeTab, setActiveTab] = useState<(typeof TABS)[number]['id']>('basic');
  const form = useProfileForm(profile, saveUserProfile.bind(null, profile.id), onSaved);

  return (
    <Modal
      label="프로필 수정"
      onClose={onClose}
      isLocked={form.isPending}
      className="max-w-220 rounded-2xl"
    >
      <div className="flex h-199 max-h-[calc(100dvh-4rem)] flex-col text-(length:--fs-body-sub) leading-5">
        <header className="flex h-16 shrink-0 items-center justify-between gap-(--space-xs) px-(--space-md)">
          <h2 className="min-w-0 truncate text-(length:--fs-h4) leading-6.5 font-bold">
            {profile.nickname} 님의 프로필 수정
          </h2>
          <button
            type="button"
            aria-label="창 닫기"
            disabled={form.isPending}
            onClick={onClose}
            className="cursor-pointer p-(--space-xs) disabled:cursor-default"
          >
            <X className="size-4 text-(--text-sub)" />
          </button>
        </header>

        <div className="flex shrink-0 border-b border-(--border-default) px-(--space-sm)">
          {TABS.map(({ id, label }) => (
            <button
              key={id}
              type="button"
              aria-pressed={id === activeTab}
              onClick={() => setActiveTab(id)}
              className={clsx(
                'h-12 cursor-pointer border-b-3 px-(--space-sm) font-bold',
                id === activeTab
                  ? 'border-(--point-purple-dark) text-(--text-default)'
                  : 'border-transparent text-(--text-sub)',
              )}
            >
              {label}
            </button>
          ))}
        </div>

        {/* 탭을 옮겨도 입력한 내용이 남도록 두 화면을 모두 두고 하나만 보여준다 */}
        <div className="min-h-0 flex-1 overflow-y-auto p-(--space-md)">
          <div hidden={activeTab !== 'basic'}>
            <BasicInfoPanel
              formId={FORM_ID}
              profile={profile}
              avatar={form.avatar}
              fieldErrors={form.fieldErrors}
              onFieldErrorChange={form.handleFieldErrorChange}
              onSubmit={form.handleSubmit}
            />
          </div>
          <div hidden={activeTab !== 'decorate'}>
            <DecoratePanel
              profile={profile}
              avatar={form.avatar}
              banner={form.banner}
              bannerIcon={form.bannerIcon}
              isSaving={form.isPending}
              onIconSelect={form.handleIconSelect}
            />
          </div>
        </div>

        <footer className="flex shrink-0 items-center justify-end gap-(--space-xs) px-(--space-md) py-(--space-sm) font-bold">
          <FieldError id="user-profile-save-error" message={form.saveError} />
          <button
            type="button"
            disabled={form.isPending}
            onClick={onClose}
            className="h-10.5 shrink-0 cursor-pointer rounded-(--radius-sm) border border-(--border-default) px-5 disabled:cursor-default disabled:opacity-60"
          >
            취소
          </button>
          <button
            type="submit"
            form={FORM_ID}
            disabled={form.isPending}
            className="h-10.5 shrink-0 cursor-pointer rounded-(--radius-sm) bg-(--point-purple-darkest) px-(--space-md) text-(--text-inverse) disabled:cursor-default disabled:opacity-60"
          >
            {form.isPending ? '저장하는 중이에요' : '저장하기'}
          </button>
        </footer>
      </div>
    </Modal>
  );
}

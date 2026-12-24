'use client';

import { useState } from 'react';
import { X } from 'lucide-react';

import { FieldError } from '@/components/auth/FieldError';
import { ConfirmDialog } from '@/components/common/ConfirmDialog';
import { BasicInfoPanel } from '@/components/mypage/BasicInfoPanel';
import { DecoratePanel } from '@/components/mypage/DecoratePanel';
import { Modal } from '@/components/mypage/Modal';
import { useProfileForm } from '@/components/mypage/useProfileForm';
import { useLeaveGuard } from '@/components/post/useLeaveGuard';

import { saveUserProfile } from './user-actions';
import { UserProfileTabs } from './UserProfileTabs';

import type { FormEvent } from 'react';
import type { ActionResult } from '@/components/auth/types';
import type { ProfileInfo } from '@/components/mypage/types';
import type { UserProfileTab } from './UserProfileTabs';

type UserProfileModalProps = {
  profile: ProfileInfo;
  onSaved: () => void;
  onClose: () => void;
};

const FORM_ID = 'user-profile-form';

export function UserProfileModal({ profile, onSaved, onClose }: UserProfileModalProps) {
  const [activeTab, setActiveTab] = useState<UserProfileTab>('basic');
  const [isTextEdited, setIsTextEdited] = useState(false);
  const [leave, setLeave] = useState<(() => void) | null>(null);
  const form = useProfileForm(profile, saveProfile, onSaved);
  const isDirty = isTextEdited || form.hasImageChange;
  const allowLeave = useLeaveGuard(isDirty, (next) => setLeave(() => next));

  // 인터넷이 끊겨도 오류 화면으로 넘어가 입력한 내용을 잃지 않게 한다
  async function saveProfile(formData: FormData): Promise<ActionResult> {
    try {
      return await saveUserProfile(profile.id, formData);
    } catch (error) {
      console.error('[UserProfileModal]', error);
      return { ok: false, message: '저장하지 못했어요. 인터넷 연결을 확인해 주세요.' };
    }
  }

  // 사진은 고른 파일이 조건에 맞을 때만 바뀌므로 form.hasImageChange로 따로 확인한다
  const handleTextEdit = (event: FormEvent) => {
    const isFile = event.target instanceof HTMLInputElement && event.target.type === 'file';
    if (!isFile) setIsTextEdited(true);
  };

  const handleClose = () => {
    if (isDirty) setLeave(() => onClose);
    else onClose();
  };

  return (
    <>
      <Modal
        label="프로필 수정"
        onClose={handleClose}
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
              onClick={handleClose}
              className="cursor-pointer p-(--space-xs) disabled:cursor-default"
            >
              <X className="size-4 text-(--text-sub)" />
            </button>
          </header>

          <UserProfileTabs activeTab={activeTab} onChange={setActiveTab} />

          {/* 탭을 옮겨도 입력한 내용이 남도록 두 화면을 모두 두고 하나만 보여준다 */}
          <div className="min-h-0 flex-1 overflow-y-auto p-(--space-md)">
            <div hidden={activeTab !== 'basic'} onChange={handleTextEdit}>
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
              onClick={handleClose}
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
      {leave && (
        <ConfirmDialog
          title="저장하지 않은 내용이 사라져요"
          description="지금 닫으면 수정한 프로필이 저장되지 않아요."
          confirmLabel="수정 내용 버리기"
          onConfirm={() => allowLeave(leave)}
          onClose={() => setLeave(null)}
        />
      )}
    </>
  );
}

'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { UserCog, X } from 'lucide-react';

import { FieldError } from '@/components/auth/FieldError';
import { ConfirmDialog } from '@/components/common/ConfirmDialog';
import { ROUTES } from '@/lib/routes';

import { AccountPanel } from './AccountPanel';
import { updateProfile } from './actions';
import { BasicInfoPanel } from './BasicInfoPanel';
import { DecoratePanel } from './DecoratePanel';
import { Modal } from './Modal';
import { ProfileTabs } from './ProfileTabs';
import { useProfileForm } from './useProfileForm';

import type { MouseEvent } from 'react';
import type { Profile, ProfileTab } from './types';

type ProfileModalProps = {
  profile: Profile;
  activeTab: ProfileTab;
  isPasswordChanged?: boolean;
};

const FORM_ID = 'profile-form';

export function ProfileModal({ profile, activeTab, isPasswordChanged = false }: ProfileModalProps) {
  const router = useRouter();
  const form = useProfileForm(profile, updateProfile);
  const [leaveHref, setLeaveHref] = useState<string | null>(null); // 경고를 확인하면 이동할 주소

  const handleLeave = (href: string) => {
    if (form.isDirty) setLeaveHref(href);
    else router.push(href, { scroll: false });
  };

  // 비밀번호 변경과 회원 탈퇴는 다른 화면이라 입력한 내용이 사라진다
  const handleAccountClick = (event: MouseEvent) => {
    const link = event.target instanceof Element && event.target.closest('a');
    if (!link || !form.isDirty) return;
    event.preventDefault();
    setLeaveHref(link.pathname);
  };

  return (
    <>
      <Modal
        label="프로필 설정"
        onClose={() => handleLeave(ROUTES.mypage)}
        isLocked={form.isPending}
        className="max-w-272.25 rounded-2xl"
      >
        <div className="flex h-199 max-h-[calc(100dvh-4rem)] flex-col">
          <header className="flex h-16 shrink-0 items-center justify-between px-(--space-md)">
            <h2 className="flex items-center gap-(--space-xs) text-(length:--fs-h4) leading-6.5 font-bold">
              <UserCog className="size-4.5" />
              프로필 설정
            </h2>
            <button
              type="button"
              aria-label="창 닫기"
              disabled={form.isPending}
              onClick={() => handleLeave(ROUTES.mypage)}
              className="cursor-pointer p-(--space-xs) disabled:cursor-default"
            >
              <X className="size-4 text-(--text-sub)" />
            </button>
          </header>

          <div className="flex min-h-0 flex-1 flex-col overflow-y-auto md:flex-row">
            <ProfileTabs activeTab={activeTab} />

            {/* 탭을 옮겨도 입력한 내용이 남도록 세 화면을 모두 두고 하나만 보여준다 */}
            <div className="flex-1 p-(--space-md) md:p-8 md:pl-20">
              <div hidden={activeTab !== 'basic'} onChange={form.handleTextEdit}>
                <BasicInfoPanel
                  key={JSON.stringify(profile)} // 저장된 값이 바뀌면 칸도 새 값으로 채운다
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
              <div
                hidden={activeTab !== 'account'}
                onClickCapture={handleAccountClick}
                className="h-full"
              >
                <AccountPanel email={profile.email} isPasswordChanged={isPasswordChanged} />
              </div>
            </div>
          </div>

          <footer className="flex shrink-0 items-center justify-end gap-(--space-xs) px-(--space-md) py-(--space-sm) text-(length:--fs-body-sub) leading-5 font-bold">
            <FieldError id="profile-save-error" message={form.saveError} />
            <button
              type="button"
              disabled={form.isPending}
              onClick={() => handleLeave(ROUTES.mypage)}
              className="h-10.5 cursor-pointer rounded-(--radius-sm) border border-(--border-default) px-5 disabled:cursor-default disabled:opacity-60"
            >
              취소
            </button>
            <button
              type="submit"
              form={FORM_ID}
              disabled={form.isPending}
              className="h-10.5 cursor-pointer rounded-(--radius-sm) bg-(--point-purple-darkest) px-8 text-(--text-inverse) disabled:cursor-default disabled:opacity-60"
            >
              {form.isPending ? '저장하는 중이에요' : '프로필 저장하기'}
            </button>
          </footer>
        </div>
      </Modal>
      {leaveHref && (
        <ConfirmDialog
          title="저장하지 않은 내용이 사라져요"
          description="지금 닫으면 수정한 프로필이 저장되지 않아요."
          confirmLabel="수정 내용 버리기"
          onConfirm={() => router.push(leaveHref, { scroll: false })}
          onClose={() => setLeaveHref(null)}
        />
      )}
    </>
  );
}

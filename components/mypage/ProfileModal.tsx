import Link from 'next/link';
import { clsx } from 'clsx';
import { Palette, ShieldUser, UserCog, UserRound, X } from 'lucide-react';

import { AccountPanel } from './AccountPanel';
import { BasicInfoPanel } from './BasicInfoPanel';
import { DecoratePanel } from './DecoratePanel';
import { Modal } from './Modal';
import { ROUTES } from './mypage-routes';

import type { Profile, ProfileTab, UploadStatus } from './types';

type ProfileModalProps = {
  profile: Profile;
  activeTab: ProfileTab;
  bannerUpload?: UploadStatus;
  avatarUpload?: UploadStatus;
  isPasswordChanged?: boolean;
};

const TABS = [
  { id: 'basic', label: '기본 정보', href: ROUTES.profile, Icon: UserRound },
  {
    id: 'decorate',
    label: '프로필 꾸미기',
    href: `${ROUTES.profile}?tab=decorate`,
    Icon: Palette,
  },
  { id: 'account', label: '계정 관리', href: `${ROUTES.profile}?tab=account`, Icon: ShieldUser },
];

// 퍼블리싱 단계: 저장은 아직 연결하지 않았다
export function ProfileModal({
  profile,
  activeTab,
  bannerUpload,
  avatarUpload,
  isPasswordChanged = false,
}: ProfileModalProps) {
  return (
    <Modal label="프로필 설정" closeHref={ROUTES.mypage} className="max-w-272.25 rounded-2xl">
      <div className="flex h-199 max-h-[calc(100dvh-4rem)] flex-col">
        <header className="flex h-16 shrink-0 items-center justify-between px-(--space-md)">
          <h2 className="flex items-center gap-(--space-xs) text-(length:--fs-h4) leading-6.5 font-bold">
            <UserCog className="size-4.5" />
            프로필 설정
          </h2>
          <Link href={ROUTES.mypage} scroll={false} aria-label="창 닫기" className="p-(--space-xs)">
            <X className="size-4 text-(--text-sub)" />
          </Link>
        </header>

        <div className="flex min-h-0 flex-1 flex-col overflow-y-auto md:flex-row">
          <nav
            aria-label="프로필 설정 항목"
            className="flex shrink-0 gap-1 border-(--border-default) px-(--space-sm) max-md:border-b md:h-59.75 md:w-51 md:flex-col md:border-r md:pt-(--space-sm)"
          >
            {TABS.map(({ id, label, href, Icon }) => (
              <Link
                key={id}
                href={href}
                scroll={false}
                aria-current={id === activeTab ? 'page' : undefined}
                className={clsx(
                  'flex h-16 items-center gap-(--space-xs) border-b-3 px-(--space-xs) text-(length:--fs-body-sub) leading-5 font-bold whitespace-nowrap md:w-34 md:px-(--space-sm)',
                  id === activeTab
                    ? 'border-(--point-purple-dark) text-(--text-default)'
                    : 'border-transparent text-(--text-sub)',
                )}
              >
                <Icon className="size-4 shrink-0" />
                {label}
              </Link>
            ))}
          </nav>

          {/* 탭을 옮겨도 입력한 내용이 남도록 세 화면을 모두 두고 하나만 보여준다 */}
          <div className="flex-1 p-(--space-md) md:p-8 md:pl-20">
            <div hidden={activeTab !== 'basic'}>
              <BasicInfoPanel profile={profile} />
            </div>
            <div hidden={activeTab !== 'decorate'}>
              <DecoratePanel
                profile={profile}
                bannerUpload={bannerUpload}
                avatarUpload={avatarUpload}
              />
            </div>
            <div hidden={activeTab !== 'account'}>
              <AccountPanel email={profile.email} isPasswordChanged={isPasswordChanged} />
            </div>
          </div>
        </div>

        <footer className="flex shrink-0 justify-end gap-(--space-xs) px-(--space-md) py-(--space-sm) text-(length:--fs-body-sub) leading-5 font-bold">
          <Link
            href={ROUTES.mypage}
            scroll={false}
            className="flex h-10.5 items-center rounded-(--radius-sm) border border-(--border-default) px-5"
          >
            취소
          </Link>
          <button
            type="button"
            className="h-10.5 cursor-pointer rounded-(--radius-sm) bg-(--point-purple-darkest) px-8 text-(--text-inverse)"
          >
            프로필 저장하기
          </button>
        </footer>
      </div>
    </Modal>
  );
}

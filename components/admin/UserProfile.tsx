import { ProfileImage } from '@/components/common/ProfileImage';
import { ResetOnHide } from '@/components/mypage/ResetOnHide';

import { EditProfileButton } from './EditProfileButton';

import type { ProfileInfo } from '@/components/mypage/types';

type UserProfileProps = {
  profile: ProfileInfo;
};

export function UserProfile({ profile }: UserProfileProps) {
  const details = [
    { label: '학교 · 전공', value: `${profile.school} ${profile.major}`.trim() },
    { label: '학년 · 상태', value: profile.gradeStatus },
    { label: '희망 분야', value: profile.field },
    { label: '희망 직무', value: profile.job },
  ];

  return (
    <section className="flex flex-col gap-(--space-xs) text-(length:--fs-body-sub) leading-5.5">
      <header className="flex items-center justify-between gap-(--space-xs)">
        <h2 className="text-(length:--fs-h3) leading-7 font-medium">프로필</h2>
        <ResetOnHide>
          <EditProfileButton profile={profile} />
        </ResetOnHide>
      </header>
      <div className="flex flex-col gap-(--space-sm) rounded-(--radius-md) border border-(--border-default) p-(--space-sm)">
        <div className="flex items-center gap-(--space-sm)">
          <div className="relative size-16 shrink-0 overflow-hidden rounded-(--radius-pill) border border-(--border-default) bg-(--bg-sub)">
            <ProfileImage src={profile.avatarUrl} sizes="64px" />
          </div>
          <div className="min-w-0 break-words">
            <p className="font-bold">{profile.nickname}</p>
            <p className="text-(--text-sub)">{profile.bio || '작성한 한줄 소개가 없어요.'}</p>
          </div>
        </div>
        <dl className="grid grid-cols-2 gap-(--space-sm) border-t border-(--border-default) pt-(--space-sm) md:grid-cols-4">
          {details.map(({ label, value }) => (
            <div key={label} className="min-w-0 break-words">
              <dt className="text-(length:--fs-caption) leading-4 font-medium">{label}</dt>
              <dd className="text-(--text-sub)">{value || '-'}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}

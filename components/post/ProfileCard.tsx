import Image from 'next/image';
import Link from 'next/link';
import { ArrowUpRight, Cloud, Heart, ImageIcon, SquareArrowOutUpRight, Sun, X } from 'lucide-react';

import { getPublicImageUrl } from '@/lib/public-image';
import { ROUTES } from '@/lib/routes';

export type AuthorProfile = {
  nickname: string;
  avatarPath: string | null;
  bannerPath: string | null;
  bio: string | null;
  major: string | null;
  gradeStatus: string | null;
  desiredJob: string | null;
  recentPosts: { id: number; title: string; imageId: string | null }[];
};

// 이 팝업 전용 스타일 (별도 CSS 파일, Tailwind 클래스 필요 없음)
const CSS = `
.pc-card, .pc-grid { width: calc(540 * var(--u)); flex-shrink: 0; }
.pc-holder { position: relative; margin-bottom: calc(10 * var(--u)); }
.pc-card { display: block; min-height: calc(400 * var(--u)); overflow: hidden; border: 1px solid var(--border-default); border-radius: calc(12 * var(--u)); background: var(--bg-default); }
.pc-close { position: absolute; top: 0; left: calc(560 * var(--u)); display: grid; place-items: center; width: calc(38 * var(--u)); height: calc(38 * var(--u)); border-radius: calc(6 * var(--u)); background: var(--bg-strong); color: var(--text-inverse); cursor: pointer; }
.pc-close svg { width: calc(18 * var(--u)); height: calc(18 * var(--u)); }
.pc-banner { display: flex; align-items: center; justify-content: flex-end; gap: calc(16 * var(--u)); height: calc(112 * var(--u)); padding: 0 calc(24 * var(--u)); background: var(--bg-strong); color: var(--text-inverse); }
.pc-banner svg { width: calc(28 * var(--u)); height: calc(28 * var(--u)); }
.pc-banner .pc-heart { width: calc(22 * var(--u)); height: calc(22 * var(--u)); }
.pc-body { padding: 0 calc(24 * var(--u)) calc(11 * var(--u)); }
.pc-avatar { position: relative; display: grid; place-items: center; width: calc(80 * var(--u)); height: calc(80 * var(--u)); margin-top: calc(-40 * var(--u)); border-radius: 50%; background: var(--text-muted); color: var(--text-inverse); font-size: calc(28 * var(--u)); font-weight: 700; }
.pc-nameline { display: flex; align-items: baseline; gap: calc(8 * var(--u)); margin-top: calc(16 * var(--u)); }
.pc-name { font-size: calc(28 * var(--u)); font-weight: 700; line-height: calc(36 * var(--u)); }
.pc-handle { font-size: calc(12 * var(--u)); color: var(--text-sub); }
.pc-bio { word-break: break-all; max-width: calc(374 * var(--u)); margin-top: calc(4 * var(--u)); font-size: calc(14 * var(--u)); line-height: calc(22 * var(--u)); color: var(--text-sub); }
.pc-info { display: grid; grid-template-columns: 1fr 1fr; gap: calc(16 * var(--u)); margin-top: calc(15 * var(--u)); padding-top: calc(15 * var(--u)); border-top: 1px solid var(--border-default); font-size: calc(14 * var(--u)); line-height: calc(22 * var(--u)); }
.pc-info dt { font-size: calc(12 * var(--u)); line-height: calc(18 * var(--u)); color: var(--text-sub); }
.pc-buttons { display: flex; gap: calc(14 * var(--u)); margin-top: calc(16 * var(--u)); }
.pc-mine { margin: calc(20 * var(--u)) calc(-8 * var(--u)) 0 calc(-8 * var(--u)); padding: 0 0 0 0; }
.pc-button { display: flex; flex: 1; align-items: center; justify-content: center; gap: calc(6 * var(--u)); height: calc(45 * var(--u)); border: 1px solid var(--point-purple); border-radius: calc(6 * var(--u)); background: var(--point-purple); color: var(--text-inverse); font-size: calc(14 * var(--u)); cursor: pointer; }
.pc-button svg { width: calc(14 * var(--u)); height: calc(14 * var(--u)); }
.pc-mine .pc-button { height: calc(37 * var(--u)); }
.pc-mine .pc-outline { border-color: var(--text-muted); background: var(--bg-sub); color: var(--text-default); }
.pc-grid { display: grid; grid-template-columns: 1fr 1fr; gap: calc(10 * var(--u)); }
.pc-tile { position: relative; display: grid; place-items: center; aspect-ratio: 1; border: 1px solid var(--border-default); background: var(--bg-default); }
.pc-tile svg { width: calc(30 * var(--u)); height: calc(30 * var(--u)); }
.pc-tile .pc-arrow { position: absolute; top: calc(18 * var(--u)); left: calc(16 * var(--u)); width: calc(16 * var(--u)); height: calc(16 * var(--u)); }
/* 카드와 사진 칸 사이 틈은 연회색으로 채움 */
.pc-holder { margin-bottom: 0; border-radius: calc(12 * var(--u)) calc(12 * var(--u)) 0 0; background: var(--bg-sub); }
.pc-grid { padding-top: calc(10 * var(--u)); background: var(--bg-sub); }
/* 회색 배경 제거(간격은 유지), 맨 아래 좌우 모서리 둥글게 */
.pc-holder { background: transparent; }
.pc-grid { background: none; } /* 카드와 첫 줄 사이 간격(padding-top)은 유지, 회색만 제거 */
.pc-grid li:nth-last-child(2) .pc-tile { border-bottom-left-radius: calc(12 * var(--u)); }
.pc-grid li:last-child .pc-tile { border-bottom-right-radius: calc(12 * var(--u)); }
.pc-wrap { --u: min(1px, 100vw / 640, 100dvh / 1000); display: flex; flex-direction: column; align-items: flex-start; width: calc(598 * var(--u)); color: var(--text-default); text-align: left; }
`;

type ProfileCardProps = {
  profile: AuthorProfile;
  isMe: boolean;
  onClose?: () => void;
};

export function ProfileCard({ profile, isMe, onClose }: ProfileCardProps) {
  const study = [profile.major, profile.gradeStatus].filter(Boolean).join(', ');

  return (
    <div className="pc-wrap">
      <style>{CSS}</style>
      <div className="pc-holder">
        {onClose && (
          <button type="button" aria-label="닫기" onClick={onClose} className="pc-close">
            <X />
          </button>
        )}
        <aside className="pc-card">
          <div className="pc-banner" style={{ position: 'relative' }}>
            {profile.bannerPath && (
              <Image
                src={getPublicImageUrl(profile.bannerPath)}
                alt=""
                fill
                sizes="540px"
                style={{ objectFit: 'cover' }}
              />
            )}
            <Cloud />
            <Heart className="pc-heart" />
            <Sun />
          </div>
          <div className="pc-body">
            <div className="pc-avatar">
              {profile.avatarPath ? (
                <Image
                  src={getPublicImageUrl(profile.avatarPath)}
                  alt=""
                  fill
                  sizes="80px"
                  style={{ objectFit: 'cover', borderRadius: '50%' }}
                />
              ) : (
                profile.nickname[0]
              )}
            </div>
            <div className="pc-nameline">
              <h2 className="pc-name">{profile.nickname}</h2>
            </div>
            {profile.bio && <p className="pc-bio">{profile.bio}</p>}
            <dl className="pc-info">
              {study && (
                <div>
                  <dt>전공, 학년</dt>
                  <dd>{study}</dd>
                </div>
              )}
              {profile.desiredJob && (
                <div>
                  <dt>희망직무</dt>
                  <dd>{profile.desiredJob}</dd>
                </div>
              )}
            </dl>
            <div className={isMe ? 'pc-buttons pc-mine' : 'pc-buttons'}>
              {isMe && (
                <Link href={ROUTES.mypage} className="pc-button pc-outline">
                  <SquareArrowOutUpRight />
                  마이페이지
                </Link>
              )}
              <Link href={ROUTES.blog(profile.nickname)} className="pc-button">
                <SquareArrowOutUpRight />
                {isMe ? '내 블로그 가기' : '개인 블로그 보기'}
              </Link>
            </div>
          </div>
        </aside>
      </div>
      <ul className="pc-grid">
        {profile.recentPosts.map((post) => (
          <li key={post.id}>
            <Link href={ROUTES.post(post.id)} aria-label={post.title} className="pc-tile">
              {post.imageId ? (
                <Image
                  src={ROUTES.image(post.imageId)}
                  unoptimized
                  alt=""
                  fill
                  sizes="270px"
                  style={{ objectFit: 'cover' }}
                />
              ) : (
                <ImageIcon />
              )}
              <ArrowUpRight className="pc-arrow" />
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

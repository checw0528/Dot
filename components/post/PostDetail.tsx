import Link from 'next/link';
import { ArrowLeft, ChevronLeft, ChevronRight, Star } from 'lucide-react';

import { CommentButton } from './CommentButton';
import { PostLikeButton } from './PostLikeButton';
import { PostProfileButton } from './PostProfileButton';
import { AVATAR } from './post-styles';

const TOOLS = ['Ai', 'Ps', 'Figma'];
const TAGS = ['#브랜딩디자인', '#포스터디자인', '#작업물'];

// 이 화면 전용 스타일 (별도 CSS 파일 필요 없음)
const CSS = `
.pd-wrap { display: flex; justify-content: center; padding-top: 20px; color: var(--text-default); }
.pd-column { display: flex; flex-direction: column; gap: 8px; width: 100%; max-width: 680px; }
.pd-back, .pd-arrow, .pd-star { display: grid; place-items: center; cursor: pointer; }
.pd-back { width: 32px; height: 32px; border: 1px solid var(--border-default); border-radius: var(--radius-sm); }
.pd-card { overflow: hidden; border: 1px solid var(--border-default); border-radius: var(--radius-md); background: var(--bg-default); }

.pd-header { display: flex; align-items: center; gap: 8px; height: 74px; padding: 0 16px; }
.pd-name { font-size: 18px; font-weight: 500; line-height: 24px; }
.pd-job { font-size: 12px; line-height: 16px; color: var(--text-sub); }
.pd-side { display: flex; flex-direction: column; justify-content: space-between; align-items: flex-end; align-self: stretch; margin-left: auto; padding: 12px 0; }
.pd-actions { display: flex; gap: 6px; height: 20px; }
.pd-edit, .pd-remove { padding: 0 8px; border: 1px solid var(--border-default); border-radius: var(--radius-sm); font-size: 11px; line-height: 18px; cursor: pointer; }
.pd-remove { border-color: var(--point-error); color: var(--point-error); }
.pd-date { padding-right: 12px; font-size: 11px; line-height: 16px; color: var(--text-sub); }

.pd-meta { display: flex; flex-wrap: wrap; align-items: center; gap: 6px; padding: 8px 16px; border-top: 1px solid var(--border-default); font-size: 12px; color: var(--text-sub); }
.pd-label { margin-right: 4px; }
.pd-chip, .pd-chipPurple { padding: 0 8px; border: 1px solid var(--border-default); border-radius: var(--radius-sm); line-height: 20px; }
.pd-chipPurple { border-color: var(--point-purple); line-height: 16px; color: var(--point-purple-dark); }
.pd-divider { height: 16px; margin: 0 4px; border-left: 1px solid var(--border-default); }

.pd-image { position: relative; display: flex; align-items: center; justify-content: space-between; aspect-ratio: 680 / 500; padding: 0 14px; background: var(--bg-sub); border-block: 1px solid var(--border-default); }
.pd-arrow { width: 36px; height: 36px; border: 1px solid var(--point-purple); border-radius: 50%; background: var(--bg-default); }
.pd-star { position: absolute; top: 10px; right: 10px; width: 40px; height: 40px; border-radius: 50%; background: var(--bg-default); }
.pd-dots { position: absolute; bottom: 12px; left: 50%; display: flex; gap: 6px; transform: translateX(-50%); }
.pd-dots span { width: 8px; height: 8px; border-radius: 50%; background: var(--text-default); opacity: 0.35; }
.pd-dots span:first-child { opacity: 1; }

.pd-body { display: flex; flex-direction: column; min-height: 256px; padding: 8px 12px 16px; }
.pd-stats { display: flex; align-items: center; gap: 16px; padding-left: 6px; font-size: 12px; }
.pd-views { align-self: flex-start; margin-left: auto; font-size: 11px; color: var(--text-sub); }
.pd-title { margin-top: 28px; font-size: 20px; font-weight: 700; line-height: 24px; }
.pd-desc { margin-top: 12px; font-size: 12px; line-height: 22px; color: var(--text-sub); }
.pd-author { color: var(--text-default); }
.pd-tags { margin-top: auto; padding-top: 40px; font-size: 11px; line-height: 18px; color: var(--point-functional); }
`;

type PostDetailProps = {
  variant: 'author' | 'viewer' | 'withdrawn';
};

export function PostDetail({ variant }: PostDetailProps) {
  const isAuthor = variant === 'author';
  const isWithdrawn = variant === 'withdrawn';

  return (
    <div className="page pd-wrap">
      <style>{CSS}</style>
      <div className="pd-column">
        <button type="button" aria-label="피드로 돌아가기" className="pd-back">
          <ArrowLeft size={14} />
        </button>
        <article className="pd-card">
          <header className="pd-header">
            {isWithdrawn ? <div className={AVATAR}>프로필</div> : <PostProfileButton isMe={isAuthor} />}
            <div>
              <p className="pd-name">{isWithdrawn ? '탈퇴한 사용자' : '하니'}</p>
              {!isWithdrawn && <p className="pd-job">브랜드 · 그래픽 디자이너 지망</p>}
            </div>
            <div className="pd-side">
              <div className="pd-actions">
                {isAuthor && (
                  <>
                    <Link href="/posts/1/edit" className="pd-edit">수정</Link>
                    <button type="button" className="pd-remove">삭제</button>
                  </>
                )}
              </div>
              <time className="pd-date">2026.12.08</time>
            </div>
          </header>
          <div className="pd-meta">
            <span className="pd-label">사용 도구</span>
            {TOOLS.map((tool) => <span key={tool} className="pd-chip">{tool}</span>)}
            <span className="pd-divider" />
            <span>카테고리</span><span className="pd-chipPurple">시각/편집</span>
            <span>작업 유형</span><span className="pd-chipPurple">포트폴리오</span>
          </div>
          <div className="pd-image">
            {isAuthor && (
              <button type="button" aria-label="대표 작업물 설정" className="pd-star"><Star size={16} /></button>
            )}
            <button type="button" aria-label="이전 이미지" className="pd-arrow"><ChevronLeft size={14} /></button>
            <button type="button" aria-label="다음 이미지" className="pd-arrow"><ChevronRight size={14} /></button>
            <div className="pd-dots"><span /><span /><span /></div>
          </div>
          <div className="pd-body">
            <div className="pd-stats">
              <PostLikeButton />
              <CommentButton />
              <span className="pd-views">조회 1,842</span>
            </div>
            <h1 className="pd-title">캠퍼스 예술제 공식 포스터 &amp; 굿즈 패키지 작업물</h1>
            <p className="pd-desc">
              <span className="pd-author">하니</span> 일러스트레이터로 기본 그리드와 타이포그래피 포스터를 설계하고, 포토샵으로 인쇄용 텍스처와 목업을 보정해 완성한 교내 축제 브랜딩 프로젝트입니다.
            </p>
            <ul className="pd-tags">
              {TAGS.map((tag) => <li key={tag}>{tag}</li>)}
            </ul>
          </div>
        </article>
      </div>
    </div>
  );
}

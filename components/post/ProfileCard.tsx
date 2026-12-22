import { ArrowUpRight, Cloud, Heart, ImageIcon, SquareArrowOutUpRight, Sun, X } from 'lucide-react';

const PREVIEWS = ['전시회 포스터 사이니지', '친환경 리필 가이드라인', '캠퍼스 매거진 편집', '소셜 굿즈 일러스트'];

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
.pc-tile:nth-last-child(2) { border-bottom-left-radius: calc(12 * var(--u)); }
.pc-tile:last-child { border-bottom-right-radius: calc(12 * var(--u)); }
.pc-wrap { --u: min(1px, 100vw / 640, 100dvh / 1000); display: flex; flex-direction: column; align-items: flex-start; width: calc(598 * var(--u)); color: var(--text-default); text-align: left; }
`;

type ProfileCardProps = {
  isMe: boolean;
  onClose?: () => void;
};

export function ProfileCard({ isMe, onClose }: ProfileCardProps) {
  return (
    <div className="pc-wrap">
      <style>{CSS}</style>
      <div className="pc-holder">
        {onClose && (
          <button type="button" aria-label="닫기" onClick={onClose} className="pc-close"><X /></button>
        )}
        <aside className="pc-card">
          <div className="pc-banner">
            <Cloud />
            <Heart className="pc-heart" />
            <Sun />
          </div>
          <div className="pc-body">
            <div className="pc-avatar">하</div>
            <div className="pc-nameline">
              <h2 className="pc-name">하니</h2>
              <p className="pc-handle">@hani_brand</p>
            </div>
            <p className="pc-bio">사용자 문제를 구조화하고 브랜드 그래픽으로 풀어내는 과정을 기록해요.</p>
            <dl className="pc-info">
              <div><dt>전공, 학년</dt><dd>시각디자인, 4학년</dd></div>
              <div><dt>희망직무</dt><dd>브랜드 · UX/UI 디자이너</dd></div>
            </dl>
            <div className={isMe ? 'pc-buttons pc-mine' : 'pc-buttons'}>
              {isMe && <button type="button" className="pc-button pc-outline"><SquareArrowOutUpRight />마이페이지</button>}
              <button type="button" className="pc-button"><SquareArrowOutUpRight />{isMe ? '내 블로그 가기' : '개인블로그 보기'}</button>
            </div>
          </div>
        </aside>
      </div>
      <ul className="pc-grid">
        {PREVIEWS.map((title) => (
          <li key={title} aria-label={title} className="pc-tile">
            <ArrowUpRight className="pc-arrow" />
            <ImageIcon />
          </li>
        ))}
      </ul>
    </div>
  );
}

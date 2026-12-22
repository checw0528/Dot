'use client';

import { useState, type FormEvent } from 'react';
import { CircleAlert, ImageIcon, MessageSquare, X } from 'lucide-react';

import { PostLikeButton } from './PostLikeButton';

type Comment = {
  id: string;
  author: string | null;
  body: string;
  time: string | null;
  isMine?: boolean;
  isReply?: boolean;
};

const COMMENTS: Comment[] = [
  { id: 'c1', author: '박민준', body: '색감 조합이랑 타이포 배치가 진짜 깔끔해요! 목업 퀄리티도 좋네요.', time: '2시간 전' },
  { id: 'c2', author: '이지수 (나)', body: '작업 과정까지 한눈에 볼 수 있어서 참고하기 좋아요 (수정됨)', time: '1시간 전', isMine: true },
  { id: 'c3', author: null, body: '삭제된 댓글입니다.', time: null },
  { id: 'c4', author: '윤아린', body: '저도 인쇄용 텍스처 브러시 정보 궁금해요!', time: '25분 전', isReply: true },
];

// 이 창 전용 스타일 (별도 CSS 파일, Tailwind 클래스 필요 없음)
const CSS = `
.cd-wrap { --u: min(1px, 100vw / 1000); display: flex; justify-content: center; margin: auto; padding: 0; color: var(--text-default); }
.cd-modal { display: grid; grid-template-columns: 1fr 1fr; flex-shrink: 0; width: calc(960 * var(--u)); max-width: 100%; height: calc(576 * var(--u)); overflow: hidden; border: 1px solid var(--border-default); border-radius: calc(12 * var(--u)); background: var(--bg-default); }
.cd-image { display: flex; flex-direction: column; align-items: center; justify-content: center; gap: calc(8 * var(--u)); border-right: 1px dashed var(--border-default); background: var(--bg-charcoal); color: var(--text-inverse); text-align: center; }
.cd-image p { font-size: calc(12 * var(--u)); }
.cd-image .cd-mono { font-family: monospace; font-size: calc(12 * var(--u)); }
.cd-panel { display: flex; flex-direction: column; min-width: 0; min-height: 0; }
.cd-header { display: flex; flex-shrink: 0; align-items: center; gap: calc(8 * var(--u)); height: calc(72 * var(--u)); padding: 0 calc(24 * var(--u)); border-bottom: 1px solid var(--border-default); }
.cd-title { font-size: calc(18 * var(--u)); font-weight: 700; line-height: calc(22 * var(--u)); }
.cd-sub { font-size: calc(12 * var(--u)); color: var(--text-muted); line-height: calc(18 * var(--u)); }
.cd-close { display: grid; place-items: center; width: calc(32 * var(--u)); height: calc(32 * var(--u)); margin-left: auto; border-radius: calc(6 * var(--u)); background: var(--button-primary); color: var(--text-inverse); cursor: pointer; }
.cd-scroll { flex: 1; min-height: 0; overflow-y: auto; padding: calc(24 * var(--u)) calc(24 * var(--u)) 0; font-size: calc(14 * var(--u)); line-height: calc(22 * var(--u)); }
.cd-post { display: flex; gap: calc(8 * var(--u)); padding-bottom: calc(16 * var(--u)); border-bottom: 1px solid var(--border-default); }
.cd-avatar { display: grid; flex-shrink: 0; place-items: center; width: calc(32 * var(--u)); height: calc(32 * var(--u)); border-radius: 50%; font-size: calc(12 * var(--u)); background: var(--text-muted); color: var(--text-inverse); }
.cd-big { width: calc(36 * var(--u)); height: calc(36 * var(--u)); }
.cd-light { border: 1px solid var(--border-default); background: var(--bg-sub); color: var(--text-default); }
.cd-purple { background: var(--point-purple); }
.cd-dark { width: calc(28 * var(--u)); height: calc(28 * var(--u)); background: var(--button-primary); }
.cd-list { display: flex; flex-direction: column; gap: calc(12 * var(--u)); padding: calc(16 * var(--u)) 0 0; }
.cd-item { display: flex; gap: calc(8 * var(--u)); }
.cd-mine { padding: calc(8 * var(--u)) calc(6 * var(--u)) calc(4 * var(--u)) calc(8 * var(--u)); border-left: 2px solid var(--text-muted); background: color-mix(in srgb, var(--bg-sub) 50%, transparent); }
.cd-reply { margin-left: calc(32 * var(--u)); padding-left: calc(16 * var(--u)); border-left: 2px solid var(--text-muted); }
.cd-content { flex: 1; min-width: 0; line-height: calc(22 * var(--u)); }
.cd-actions { display: flex; gap: calc(12 * var(--u)); font-size: calc(12 * var(--u)); color: var(--text-muted); line-height: calc(20 * var(--u)); }
.cd-actions span { margin-right: auto; }
.cd-actions button { color: var(--text-default); cursor: pointer; }
.cd-actions .cd-delete { color: var(--point-error); }
.cd-deleted { display: flex; align-items: center; gap: calc(8 * var(--u)); height: calc(40 * var(--u)); padding: 0 calc(8 * var(--u)); background: var(--bg-sub); color: var(--text-muted); }
.cd-stats { display: flex; flex-shrink: 0; align-items: center; gap: calc(16 * var(--u)); height: calc(33 * var(--u)); padding: 0 calc(24 * var(--u)); border-block: 1px solid var(--border-default); font-size: calc(12 * var(--u)); }
.cd-stats button, .cd-count { display: flex; align-items: center; gap: calc(4 * var(--u)); }
.cd-sort { margin-left: auto; color: var(--text-muted); }
.cd-form { flex-shrink: 0; height: calc(58 * var(--u)); padding: calc(14 * var(--u)) calc(24 * var(--u)) 0; }
.cd-row { display: flex; align-items: center; gap: calc(8 * var(--u)); }
.cd-row input { flex: 1; min-width: 0; font-size: calc(14 * var(--u)); outline: none; }
.cd-row span { font-size: calc(12 * var(--u)); color: var(--text-muted); }
.cd-send { padding: 2px calc(10 * var(--u)); border-radius: calc(6 * var(--u)); background: var(--button-primary); color: var(--text-inverse); font-size: calc(12 * var(--u)); line-height: calc(20 * var(--u)); cursor: pointer; }
.cd-form .input-error-message { margin-top: 2px; font-size: calc(12 * var(--u)); }
.cd-reply { min-height: calc(64 * var(--u)); }
.cd-deleted { margin-top: calc(4 * var(--u)); }
.cd-mine { margin-top: calc(4 * var(--u)); padding-bottom: calc(8 * var(--u)); }
.cd-form:has(.input-error-message) { padding-top: calc(6 * var(--u)); }
.cd-image svg { width: calc(32 * var(--u)); height: calc(32 * var(--u)); }
.cd-close svg { width: calc(16 * var(--u)); height: calc(16 * var(--u)); }
.cd-deleted svg { width: calc(14 * var(--u)); height: calc(14 * var(--u)); }
.cd-stats svg { width: calc(16 * var(--u)); height: calc(16 * var(--u)); }
.cd-form .input-error-message svg { width: calc(12 * var(--u)); height: calc(12 * var(--u)); }
.cd-stats button { font-size: calc(12 * var(--u)); }
@media (max-width: 767px) { .cd-wrap { --u: 1px; } .cd-modal { grid-template-columns: 1fr; width: 100%; height: auto; } .cd-image { min-height: 280px; } .cd-panel { height: 576px; } }
`;

type CommentDialogProps = {
  hasError?: boolean;
  onClose?: () => void;
};

export function CommentDialog({ hasError = false, onClose }: CommentDialogProps) {
  const [text, setText] = useState('');
  const [error, setError] = useState(hasError);

  // 내용 없이 '게시'를 누르면 경고 문구를 보여줍니다
  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    setError(text.trim() === '');
  };

  return (
    <div className="cd-wrap">
      <style>{CSS}</style>
      <section className="cd-modal">
        <div className="cd-image">
          <ImageIcon />
          <p className="cd-mono">WIREFRAME IMAGE 01 / 03</p>
          <p>캠퍼스 예술제 공식 포스터 &amp; 굿즈 패키지</p>
        </div>
        <div className="cd-panel">
          <header className="cd-header">
            <span className="cd-avatar cd-big">하</span>
            <div>
              <p className="cd-title">하니 · 댓글 1.1k</p>
              <p className="cd-sub">Ai · Ps · #작업물</p>
            </div>
            <button type="button" aria-label="닫기" onClick={onClose} className="cd-close"><X /></button>
          </header>
          <div className="cd-scroll">
            <div className="cd-post">
              <span className="cd-avatar">하</span>
              <div>
                <p><b>하니</b> 일러스트레이터로 기본 그리드와 타이포그래피 포스터를 설계하고 포토샵으로 목업을 완성했어요.</p>
                <p className="cd-sub">2026.12.08</p>
              </div>
            </div>
            <ul className="cd-list">
              {COMMENTS.map((comment) => {
                if (!comment.author) {
                  return (
                    <li key={comment.id} className="cd-deleted"><MessageSquare />{comment.body}</li>
                  );
                }
                const tone = comment.isMine ? 'cd-purple' : comment.isReply ? 'cd-dark' : 'cd-light';
                return (
                  <li key={comment.id} className={`cd-item ${comment.isMine ? 'cd-mine' : ''} ${comment.isReply ? 'cd-reply' : ''}`}>
                    <span className={`cd-avatar ${tone}`}>{comment.author[0]}</span>
                    <div className="cd-content">
                      <p><b>{comment.author}</b> {comment.body}</p>
                      <div className="cd-actions">
                        <span>{comment.time}</span>
                        {comment.isMine && <><button type="button">수정</button><button type="button" className="cd-delete">삭제</button></>}
                        {!comment.isMine && !comment.isReply && <button type="button">답글</button>}
                      </div>
                    </div>
                  </li>
                );
              })}
            </ul>
          </div>
          <div className="cd-stats">
            <PostLikeButton />
            <span className="cd-count"><MessageSquare />1.1k</span>
            <span className="cd-sort">작성일 순</span>
          </div>
          <form className="cd-form" onSubmit={handleSubmit} noValidate>
            <div className="cd-row">
              <input value={text} onChange={(e) => { setText(e.target.value); setError(false); }} aria-label="댓글" aria-invalid={error} placeholder="댓글 달기... (최대 500자)" maxLength={500} />
              <span>{text.length} / 500자</span>
              <button type="submit" className="cd-send">게시</button>
            </div>
            {error && <p role="alert" className="input-error-message"><CircleAlert />댓글을 입력하세요</p>}
          </form>
        </div>
      </section>
    </div>
  );
}

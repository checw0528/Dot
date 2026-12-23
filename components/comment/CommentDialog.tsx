'use client';

import { useRef, useState, useTransition, type FormEvent } from 'react';
import Image from 'next/image';
import { CircleAlert, ImageIcon, MessageSquare, X } from 'lucide-react';

import { LoginGuideDialog } from '@/components/common/LoginGuideDialog';
import { LikeButton } from '@/components/like/LikeButton';
import { ROUTES } from '@/lib/routes';

import { createComment } from './actions';
import { CommentItem } from './CommentItem';
import { getCommentError, MAX_COMMENT_LENGTH } from './schemas';

import type { CommentData, CommentThread } from './queries';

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
.cd-image { position: relative; }
.cd-content { overflow-wrap: anywhere; white-space: pre-line; }
.cd-empty { padding: calc(32 * var(--u)) 0; text-align: center; color: var(--text-muted); }
.cd-edit { width: 100%; min-height: calc(64 * var(--u)); padding: calc(6 * var(--u)); border: 1px solid var(--border-default); border-radius: calc(6 * var(--u)); }
.cd-target { display: flex; justify-content: space-between; padding: calc(6 * var(--u)) calc(24 * var(--u)); background: var(--bg-sub); font-size: calc(12 * var(--u)); }
.cd-target button { cursor: pointer; }
.cd-form { height: auto; min-height: calc(58 * var(--u)); padding-bottom: calc(10 * var(--u)); }
.cd-send:disabled { opacity: .6; }
@media (max-width: 767px) { .cd-wrap { --u: 1px; } .cd-modal { grid-template-columns: 1fr; width: 100%; height: auto; } .cd-image { min-height: 180px; } .cd-panel { height: min(576px, calc(100dvh - 220px)); } }
`;

export type CommentPost = {
  id: number;
  title: string;
  authorName: string;
  imageId: string | null;
  isPublic: boolean;
  isLiked: boolean;
  likeCount: number;
  commentCount: number;
};

type CommentDialogProps = {
  post: CommentPost;
  comments: CommentThread[];
  isLoggedIn: boolean;
  onClose: () => void;
};

export function CommentDialog({ post, comments, isLoggedIn, onClose }: CommentDialogProps) {
  const [text, setText] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [replyTarget, setReplyTarget] = useState<CommentData | null>(null);
  const [isGuideOpen, setIsGuideOpen] = useState(false);
  const [isPending, startTransition] = useTransition();
  const inputRef = useRef<HTMLInputElement>(null);

  const handleReply = (comment: CommentData) => {
    if (!isLoggedIn) {
      setIsGuideOpen(true);
      return;
    }
    setReplyTarget(comment);
    inputRef.current?.focus();
  };

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    if (isPending) return;
    if (!isLoggedIn) {
      setIsGuideOpen(true);
      return;
    }
    const contentError = getCommentError(text);
    setError(contentError);
    if (contentError) return;
    startTransition(async () => {
      try {
        const result = await createComment(post.id, text, replyTarget?.id ?? null);
        if (result.ok) {
          setText('');
          setReplyTarget(null);
        } else {
          setError(result.message);
        }
      } catch {
        setError('댓글을 등록하지 못했어요. 네트워크를 확인해 주세요.');
      }
    });
  };

  return (
    <div className="cd-wrap">
      <style>{CSS}</style>
      <section className="cd-modal">
        <div className="cd-image">
          {post.imageId ? (
            <Image
              src={ROUTES.image(post.imageId)}
              alt=""
              fill
              sizes="480px"
              unoptimized={!post.isPublic}
              className="object-contain"
            />
          ) : (
            <>
              <ImageIcon />
              <p>{post.title}</p>
            </>
          )}
        </div>
        <div className="cd-panel">
          <header className="cd-header">
            <span className="cd-avatar cd-big">{post.authorName[0]}</span>
            <div className="min-w-0">
              <p className="cd-title">
                {post.authorName} · 댓글 {post.commentCount.toLocaleString('ko-KR')}
              </p>
              <p className="cd-sub truncate">{post.title}</p>
            </div>
            <button type="button" aria-label="닫기" onClick={onClose} className="cd-close">
              <X />
            </button>
          </header>
          <div className="cd-scroll">
            {comments.length === 0 && (
              <p className="cd-empty">아직 댓글이 없어요. 첫 댓글을 남겨 보세요.</p>
            )}
            <ul className="cd-list">
              {comments.flatMap((thread) => [
                <CommentItem key={thread.id} comment={thread} onReply={handleReply} />,
                ...thread.replies.map((reply) => <CommentItem key={reply.id} comment={reply} />),
              ])}
            </ul>
          </div>
          <div className="cd-stats">
            <LikeButton
              postId={post.id}
              isLiked={post.isLiked}
              likeCount={post.likeCount}
              isLoggedIn={isLoggedIn}
            />
            <span className="cd-count">
              <MessageSquare />
              {post.commentCount.toLocaleString('ko-KR')}
            </span>
            <span className="cd-sort">작성일 순</span>
          </div>
          {replyTarget && (
            <p className="cd-target">
              {replyTarget.authorName}님에게 답글 다는 중
              <button type="button" onClick={() => setReplyTarget(null)}>
                취소
              </button>
            </p>
          )}
          <form className="cd-form" onSubmit={handleSubmit} noValidate>
            <div className="cd-row">
              <input
                ref={inputRef}
                value={text}
                onChange={(event) => {
                  setText(event.target.value);
                  setError(null);
                }}
                aria-label={replyTarget ? '답글' : '댓글'}
                aria-invalid={error !== null}
                placeholder={`${replyTarget ? '답글' : '댓글'} 달기... (최대 ${MAX_COMMENT_LENGTH}자)`}
              />
              <span>
                {text.length} / {MAX_COMMENT_LENGTH}자
              </span>
              <button type="submit" disabled={isPending} className="cd-send">
                {isPending ? '등록 중' : '게시'}
              </button>
            </div>
            {error && (
              <p role="alert" className="input-error-message">
                <CircleAlert />
                {error}
              </p>
            )}
          </form>
        </div>
      </section>
      {isGuideOpen && (
        <LoginGuideDialog
          description="로그인하면 댓글과 답글을 남길 수 있어요."
          onClose={() => setIsGuideOpen(false)}
        />
      )}
    </div>
  );
}

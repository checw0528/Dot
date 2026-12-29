import { ArrowLeft } from 'lucide-react';

import { CommentButton } from '@/components/comment/CommentButton';
import { LikeButton } from '@/components/like/LikeButton';
import { formatDate } from '@/lib/date';

import { BackButton } from './BackButton';
import { PostContent } from './PostContent';
import { PostImageCarousel } from './PostImageCarousel';
import { PostOwnerActions } from './PostOwnerActions';
import { PostProfileButton } from './PostProfileButton';
import { PostViewCount } from './PostViewCount';
import { AVATAR } from './post-styles';

import type { CommentThread } from '@/components/comment/queries';
import type { AuthorProfile } from './ProfileCard';
import type { PostDetailData } from './queries';

// 이 화면 전용 스타일 (별도 CSS 파일 필요 없음)
const CSS = `
.pd-wrap { display: flex; justify-content: center; min-height: 100vh; padding-top: 20px; background: var(--bg-sub); color: var(--text-default); }
.pd-column { display: flex; flex-direction: column; gap: 8px; width: 100%; max-width: 680px; }
.pd-back, .pd-arrow, .pd-star { display: grid; place-items: center; cursor: pointer; }
.pd-back { width: 32px; height: 32px; border: 1px solid var(--border-default); border-radius: var(--radius-sm); background: var(--bg-default); }
.pd-card { overflow: hidden; border-radius: var(--radius-md); background: var(--bg-default); box-shadow: 0 1px 2px rgb(46 40 52 / .05), 0 10px 32px rgb(46 40 52 / .09); }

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
.pd-chip, .pd-chipPurple { padding: 0 8px; border: 1px solid var(--border-default); border-radius: var(--radius-sm); line-height: 20px; color: var(--point-purple-dark); }
.pd-chipPurple { border-color: var(--point-purple); line-height: 16px; }
.pd-divider { height: 16px; margin: 0 4px; border-left: 1px solid var(--border-default); }

.pd-image { position: relative; overflow: hidden; display: flex; align-items: center; justify-content: space-between; aspect-ratio: 680 / 500; padding: 0 14px; background: var(--bg-sub); border-top: 1px solid var(--border-default); }
/* 사진 양옆 빈 곳을 같은 사진으로 흐리게 채웁니다. 가장자리가 비치지 않도록 조금 크게 그립니다 */
.pd-blur { object-fit: cover; opacity: 0.4; filter: blur(40px); transform: scale(1.3); }
.pd-arrow { width: 36px; height: 36px; border: 1px solid var(--point-purple); border-radius: 50%; background: var(--bg-default); }
.pd-star { position: absolute; top: 10px; right: 10px; width: 40px; height: 40px; border-radius: 50%; background: var(--bg-default); }
.pd-dots button { cursor: pointer; }
.pd-arrow, .pd-star, .pd-dots { z-index: 1; }
.pd-star[aria-pressed="true"] svg { fill: var(--point-purple); color: var(--point-purple); }
.pd-dots { position: absolute; bottom: 12px; left: 50%; display: flex; gap: 6px; transform: translateX(-50%); }
.pd-dots button { width: 8px; height: 8px; border-radius: 50%; background: var(--text-default); opacity: 0.35; }
.pd-dots button[aria-current="true"] { opacity: 1; }

.pd-body { display: flex; flex-direction: column; min-height: 256px; padding: 14px 24px 28px; }
.pd-stats { display: flex; align-items: center; gap: 16px; font-size: 12px; }
.pd-views { align-self: flex-start; margin-left: auto; font-size: 11px; color: var(--text-sub); }
.pd-title { margin-top: 28px; font-size: 28px; font-weight: 700; line-height: 38px; overflow-wrap: anywhere; }
.pd-desc { margin-top: 16px; font-size: 15px; line-height: 26px; color: var(--text-sub); overflow-wrap: anywhere; }
.pd-author { color: var(--text-default); }
.pd-tags { display: flex; flex-wrap: wrap; gap: 6px; margin-top: auto; padding-top: 40px; }
.pd-tags li { padding: 0 10px; border-radius: var(--radius-pill); background: var(--bg-sub); font-size: 12px; line-height: 24px; color: var(--point-purple-dark); }
@media (max-width: 767px) {
  .pd-body { padding-inline: 16px; }
  .pd-title { font-size: 22px; line-height: 30px; }
}
`;

type PostDetailProps = {
  post: PostDetailData;
  recentPosts: AuthorProfile['recentPosts'];
  comments: CommentThread[];
  isLiked: boolean;
  isLoggedIn: boolean;
};

export function PostDetail({ post, recentPosts, comments, isLiked, isLoggedIn }: PostDetailProps) {
  const { author } = post;
  // 탈퇴한 사용자는 이름·프로필을 보여주지 않습니다.
  const profile: AuthorProfile | null =
    author && !author.deleted_at && author.nickname
      ? {
          nickname: author.nickname,
          avatarPath: author.avatar_path,
          bannerPath: author.banner_path,
          bio: author.bio,
          major: author.major,
          gradeStatus: author.grade_status,
          desiredJob: author.desired_job,
          recentPosts,
        }
      : null;
  const tools = post.post_tools.flatMap((tool) => {
    const name = tool.tools?.name ?? tool.custom_name;
    return name ? [{ id: tool.id, name }] : [];
  });
  const tags = post.post_tags.flatMap((item) => (item.tags ? [item.tags] : []));

  return (
    <main className="page pd-wrap">
      <style>{CSS}</style>
      <div className="pd-column">
        <BackButton className="pd-back">
          <ArrowLeft size={14} />
        </BackButton>
        <article className="pd-card">
          <header className="pd-header">
            {profile ? (
              <PostProfileButton profile={profile} isMe={post.isMine} />
            ) : (
              <>
                <div className={AVATAR}>?</div>
                <p className="pd-name">탈퇴한 사용자</p>
              </>
            )}
            <div className="pd-side">
              <div className="pd-actions">
                {!post.isPublic && (
                  <span className="pd-edit">{post.status === 'draft' ? '임시저장' : '비공개'}</span>
                )}
                {post.canManage && <PostOwnerActions postId={post.id} />}
              </div>
              <time className="pd-date" dateTime={post.published_at ?? post.created_at}>
                {formatDate(post.published_at ?? post.created_at)}
              </time>
            </div>
          </header>
          <div className="pd-meta">
            {tools.length > 0 && (
              <>
                <span className="pd-label">사용 도구</span>
                {tools.map((tool) => (
                  <span key={tool.id} className="pd-chip">
                    {tool.name}
                  </span>
                ))}
                <span className="pd-divider" />
              </>
            )}
            {post.categories && (
              <>
                <span>카테고리</span>
                <span className="pd-chipPurple">{post.categories.name}</span>
              </>
            )}
            {post.work_types && (
              <>
                <span>작업 유형</span>
                <span className="pd-chipPurple">{post.work_types.name}</span>
              </>
            )}
          </div>
          <PostImageCarousel
            postId={post.id}
            title={post.title ?? ''}
            imageIds={post.imageIds}
            isPublic={post.isPublic}
            canPin={post.canManage && post.isPublic}
            isPinned={post.pinned_at !== null}
          />
          <div className="pd-body">
            <div className="pd-stats">
              <LikeButton
                postId={post.id}
                isLiked={isLiked}
                likeCount={post.like_count}
                isLoggedIn={isLoggedIn}
              />
              <CommentButton
                post={{
                  id: post.id,
                  title: post.title ?? '제목 없음',
                  authorName: profile?.nickname ?? '탈퇴한 사용자',
                  imageId: post.imageIds[0] ?? null,
                  isPublic: post.isPublic,
                  isLiked,
                  likeCount: post.like_count,
                  commentCount: post.comment_count,
                }}
                comments={comments}
                isLoggedIn={isLoggedIn}
              />
              <PostViewCount
                key={post.id}
                postId={post.id}
                initialCount={post.view_count}
                isCounted={post.status === 'published'}
              />
            </div>
            <h1 className="pd-title">{post.title ?? '제목 없음'}</h1>
            <div className="pd-desc prose max-w-none">
              <PostContent content={post.content} />
            </div>
            {tags.length > 0 && (
              <ul className="pd-tags">
                {tags.map((tag) => (
                  <li key={tag.id}>#{tag.name}</li>
                ))}
              </ul>
            )}
          </div>
        </article>
      </div>
    </main>
  );
}

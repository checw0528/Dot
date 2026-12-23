'use client';

import { useLayoutEffect, useRef, useState } from 'react';
import { useRouter } from 'next/navigation';
import type { Editor } from '@tiptap/react';
import { FolderOpen } from 'lucide-react';

import { removeImage, swapImages } from '@/components/common/editor/image-commands';
import { formatDateTime } from '@/lib/date';
import { ROUTES } from '@/lib/routes';

import { discardAutoDraft, savePost } from './actions';
import { DraftDialog } from './DraftDialog';
import { EditorSection } from './EditorSection';
import { ImageSection } from './ImageSection';
import { LeaveDialog } from './LeaveDialog';
import { MAX_TITLE_LENGTH, publishSchema } from './schemas';
import { showPageToast, Toast, useToast } from './Toast';
import { ToolSection } from './ToolSection';
import { useLeaveGuard } from './useLeaveGuard';
import { usePostImages } from './usePostImages';

import type { DraftSummary, EditablePost, PostFormOptions, PostFormValues } from './types';

export type PostFormProps = {
  post: EditablePost | null;
  options: PostFormOptions;
  drafts: DraftSummary[];
};

type FieldErrors = Record<string, string[] | undefined>;

const EMPTY_VALUES: PostFormValues = {
  title: '',
  categoryId: null,
  workTypeId: null,
  content: null,
  visibility: 'public',
  toolIds: [],
  customTools: [],
  thumbnailImageId: null,
};
const BOX =
  'flex flex-col gap-(--space-xs) rounded-(--radius-md) border border-transparent bg-(--bg-default) p-(--space-md)';
const ERROR = 'border-(--point-error)!';
const VISIBILITIES = [
  { id: 'public' as const, label: '전체 공개', description: '피드와 개인 블로그에 모두 노출돼요.' },
  { id: 'private' as const, label: '비공개', description: '다른 사용자에게는 보이지 않아요.' },
];
const BUTTON =
  'type-caption cursor-pointer rounded-(--radius-sm) border border-(--border-default) px-(--space-sm) py-(--space-xs)';

export function PostForm({
  post,
  options,
  drafts,
  onReset,
}: PostFormProps & { onReset: () => void }) {
  const router = useRouter();
  const isEdit = post?.isPublished ?? false;
  const initialValues = post?.values ?? EMPTY_VALUES;

  const leaveRef = useRef<HTMLDialogElement>(null);
  const draftRef = useRef<HTMLDialogElement>(null);
  const pendingLeaveRef = useRef<(() => void) | null>(null);
  const [editor, setEditor] = useState<Editor | null>(null);
  const [values, setValues] = useState(initialValues);
  const [savedSnapshot, setSavedSnapshot] = useState(() => JSON.stringify(initialValues));
  const [postId, setPostId] = useState(post?.id ?? null);
  const [savedAt, setSavedAt] = useState(post?.updatedAt ?? null);
  // 이미지를 올리느라 자동으로 만든 뒤 아직 직접 저장하지 않은 임시저장 글인지
  const [isAutoDraft, setIsAutoDraft] = useState(false);
  const { message: toast, showToast } = useToast();
  const [isSaving, setIsSaving] = useState(false);
  const [message, setMessage] = useState<string | null>(null);
  const [fieldErrors, setFieldErrors] = useState<FieldErrors>({});

  const updateValues = (patch: Partial<PostFormValues>) => {
    setValues((prev) => ({ ...prev, ...patch }));
    setFieldErrors((prev) => {
      const next = { ...prev };
      Object.keys(patch).forEach((key) => delete next[key]);
      return next;
    });
  };

  const postImages = usePostImages({
    editor,
    content: values.content,
    postId,
    initialImages: post?.images ?? [],
    onDraftCreated: (createdId) => {
      setPostId(createdId);
      setIsAutoDraft(true);
    },
    onReplaced: (oldId, newId) =>
      setValues((prev) =>
        prev.thumbnailImageId === oldId ? { ...prev, thumbnailImageId: newId } : prev,
      ),
  });

  const { images } = postImages;
  const thumbnailId =
    images.find((image) => image.id === values.thumbnailImageId)?.id ?? images[0]?.id ?? null;
  const isDirty = isAutoDraft || postImages.isUploading || JSON.stringify(values) !== savedSnapshot;
  const isBusy = isSaving || postImages.isUploading;

  const askLeave = (leave: () => void) => {
    pendingLeaveRef.current = leave;
    draftRef.current?.close();
    if (!leaveRef.current?.open) leaveRef.current?.showModal();
  };
  const allowLeave = useLeaveGuard(isDirty, askLeave);

  const requestLeave = (leave: () => void) => {
    if (isDirty) askLeave(leave);
    else leave();
  };

  // 다른 화면으로 가도 화면이 숨겨진 채 남으므로 열린 창을 닫습니다.
  useLayoutEffect(() => {
    const dialogs = [leaveRef.current, draftRef.current];
    return () => dialogs.forEach((dialog) => dialog?.close());
  }, []);

  const save = async (mode: 'draft' | 'publish') => {
    if (postImages.isUploading) {
      setMessage('이미지를 올리는 중이에요. 다 올라간 뒤에 저장해 주세요.');
      return null;
    }
    setMessage(null);
    setFieldErrors({});
    const submitted = values;
    if (mode === 'publish') {
      const parsed = publishSchema.safeParse(submitted);
      if (!parsed.success) {
        const errors: FieldErrors = {};
        parsed.error.issues.forEach((issue) => {
          const key = String(issue.path[0]);
          errors[key] = [...(errors[key] ?? []), issue.message];
        });
        setFieldErrors(errors);
        setMessage('입력값을 확인한 뒤 다시 게시해 주세요.');
        window.scrollTo({ top: 0, behavior: 'smooth' });
        return null;
      }
    }

    setIsSaving(true);
    try {
      // 에디터가 만든 속성(attrs) 객체는 서버로 그대로 보내면 깨지므로 일반 객체로 바꿉니다.
      const content = JSON.parse(JSON.stringify(submitted.content));
      const result = await savePost({ postId, mode }, { ...submitted, content });
      if (!result.ok) {
        if (result.postId) setPostId(result.postId);
        setFieldErrors(result.fieldErrors ?? {});
        setMessage(result.message);
        window.scrollTo({ top: 0, behavior: 'smooth' });
        return null;
      }
      setPostId(result.postId);
      setSavedAt(result.savedAt);
      setSavedSnapshot(JSON.stringify(submitted));
      setIsAutoDraft(false);
      postImages.clearUnsaved();
      return result.postId;
    } catch {
      setMessage('저장하지 못했어요. 네트워크를 확인하고 다시 시도해 주세요.');
      return null;
    } finally {
      setIsSaving(false);
    }
  };

  const handlePublish = async () => {
    const savedId = await save('publish');
    if (!savedId) return;
    showPageToast(isEdit ? '게시글을 저장했어요.' : '게시글을 게시했어요.');
    allowLeave(() => router.push(ROUTES.post(savedId)));
  };

  const handleDraftSave = async () => {
    if (await save('draft')) showToast('임시저장했어요.');
  };

  const handleLeaveSave = async () => {
    const savedId = await save(isEdit ? 'publish' : 'draft');
    leaveRef.current?.close();
    if (!savedId) return;
    showPageToast(isEdit ? '게시글을 저장했어요.' : '임시저장했어요.');
    allowLeave(() => pendingLeaveRef.current?.());
  };

  // 저장하지 않고 나가면 이번에 올린 이미지와 자동으로 만든 글을 정리합니다. 정리에 실패해도 이동은 막지 않습니다.
  const handleDiscard = async () => {
    setIsSaving(true);
    try {
      if (postId && isAutoDraft) {
        await discardAutoDraft(postId);
      } else if (postId && postImages.unsavedIds.length > 0) {
        await fetch(ROUTES.postImages, {
          method: 'DELETE',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ postId, imageIds: postImages.unsavedIds }),
        });
      }
    } catch (error) {
      console.error('[handleDiscard]', error);
    }
    setIsSaving(false);
    leaveRef.current?.close();
    allowLeave(() => pendingLeaveRef.current?.());
  };

  const handleDraftDeleted = (draftId: number) => {
    if (draftId !== postId) return;
    allowLeave(() => {
      router.replace(ROUTES.postNew);
      onReset();
    });
  };

  const statusText = isSaving ? '저장 중...' : isDirty || !savedAt ? '저장 안 됨' : '저장됨';
  const category = options.categories.find((item) => item.id === values.categoryId) ?? null;
  const selects = [
    { key: 'categoryId' as const, label: '카테고리', items: options.categories },
    { key: 'workTypeId' as const, label: '작업유형', items: options.workTypes },
  ];

  return (
    <div className="min-h-screen bg-(--bg-sub) pb-(--space-lg) text-(--text-default)">
      <div className="sticky top-0 z-20 flex flex-wrap items-center gap-(--space-sm) border-b border-(--border-default) bg-(--bg-default) px-(--space-lg) py-(--space-sm) max-md:gap-(--space-xs) max-md:px-(--space-sm) max-md:py-(--space-xs)">
        <button
          type="button"
          className={BUTTON}
          onClick={() =>
            requestLeave(() => router.push(isEdit && postId ? ROUTES.post(postId) : ROUTES.home))
          }
        >
          나가기
        </button>
        <h1 className="type-subheading">{isEdit ? '포트폴리오 수정' : '새 포트폴리오 작성'}</h1>
        <span
          role="status"
          className="type-caption ml-auto flex flex-col items-end text-(--text-muted)"
        >
          <span>{statusText}</span>
          {savedAt && !isSaving && <span>마지막 저장 {formatDateTime(savedAt)}</span>}
        </span>
        {!isEdit && (
          <>
            <button
              type="button"
              className={`${BUTTON} inline-flex items-center gap-1.5 whitespace-nowrap`}
              onClick={() => draftRef.current?.showModal()}
            >
              <FolderOpen size={14} />
              임시저장된 글({drafts.length})
            </button>
            <button
              type="button"
              disabled={isBusy}
              className={`${BUTTON} bg-(--point-purple) text-(--text-inverse) disabled:opacity-60`}
              onClick={handleDraftSave}
            >
              임시저장
            </button>
          </>
        )}
        <button
          type="button"
          disabled={isBusy}
          className={`${BUTTON} bg-(--button-primary) text-(--text-inverse) disabled:opacity-60`}
          onClick={handlePublish}
        >
          {isEdit ? '저장하기' : '게시하기'}
        </button>
      </div>

      <div className="mx-auto mt-(--space-md) flex max-w-240 flex-col gap-(--space-sm) px-(--space-sm)">
        {message && (
          <p
            role="alert"
            className={`${ERROR} type-caption rounded-(--radius-sm) border bg-(--point-error-bg) p-(--space-sm) text-(--point-error)`}
          >
            {message}
          </p>
        )}
        <section
          className={`${BOX} ${fieldErrors.categoryId || fieldErrors.workTypeId ? ERROR : ''}`}
        >
          <h2 className="type-subheading">카테고리 분류 (필수)</h2>
          {selects.map(({ key, label, items }) => (
            <div key={key}>
              <label>
                {label}
                <select
                  className="input"
                  aria-invalid={Boolean(fieldErrors[key])}
                  value={values[key] ?? ''}
                  onChange={(event) =>
                    updateValues({ [key]: event.target.value ? Number(event.target.value) : null })
                  }
                >
                  <option value="">선택해 주세요</option>
                  {items.map((item) => (
                    <option key={item.id} value={item.id}>
                      {item.name}
                    </option>
                  ))}
                </select>
              </label>
              {fieldErrors[key] && <p className="input-error-message">{fieldErrors[key][0]}</p>}
            </div>
          ))}
        </section>

        <ToolSection
          category={category}
          tools={options.tools}
          toolIds={values.toolIds}
          customTools={values.customTools}
          onToolIdsChange={(toolIds) => updateValues({ toolIds })}
          onCustomToolsChange={(customTools) => updateValues({ customTools })}
        />

        <section className={`${BOX} ${fieldErrors.title ? ERROR : ''}`}>
          <div className="flex justify-between">
            <label className="type-subheading" htmlFor="title">
              제목 (필수)
            </label>
            <span className="type-caption text-(--text-muted)">
              {values.title.length} / {MAX_TITLE_LENGTH}자
            </span>
          </div>
          <input
            id="title"
            className="input"
            aria-invalid={Boolean(fieldErrors.title)}
            maxLength={MAX_TITLE_LENGTH}
            placeholder="포트폴리오 제목을 입력해 주세요 (예: 실시간 스터디 매칭 서비스 UX 설계)"
            value={values.title}
            onChange={(event) => updateValues({ title: event.target.value })}
          />
          {fieldErrors.title && <p className="input-error-message">{fieldErrors.title[0]}</p>}
        </section>

        <ImageSection
          images={images}
          uploads={postImages.uploads}
          notice={postImages.notice}
          error={fieldErrors.content?.[0]}
          thumbnailId={thumbnailId}
          onFiles={postImages.addFiles}
          onRetry={postImages.retryUpload}
          onCancel={postImages.cancelUpload}
          onSwap={(firstId, secondId) => editor && swapImages(editor, firstId, secondId)}
          onRemove={(imageId) => editor && removeImage(editor, imageId)}
          onThumbnailChange={(thumbnailImageId) => updateValues({ thumbnailImageId })}
        />

        <EditorSection
          initialContent={initialValues.content}
          content={values.content}
          error={fieldErrors.content?.[0]}
          onReady={setEditor}
          onChange={(content) => updateValues({ content })}
          onImageFiles={postImages.addFiles}
        />

        <fieldset className={BOX}>
          <legend className="type-subheading float-left">공개 범위</legend>
          {VISIBILITIES.map((item) => (
            <label
              key={item.id}
              className={`flex gap-(--space-xs) rounded-(--radius-sm) p-(--space-sm) ${values.visibility === item.id ? 'bg-(--point-purple) text-(--text-inverse)' : ''}`}
            >
              <input
                type="radio"
                name="visibility"
                checked={values.visibility === item.id}
                onChange={() => updateValues({ visibility: item.id })}
              />
              <span>
                {item.label}
                <span className="type-caption block">{item.description}</span>
              </span>
            </label>
          ))}
        </fieldset>
      </div>

      {!isEdit && (
        <DraftDialog
          ref={draftRef}
          drafts={drafts}
          currentId={postId}
          onSelect={(draftId) =>
            requestLeave(() => {
              draftRef.current?.close();
              router.push(ROUTES.postDraft(draftId));
            })
          }
          onDeleted={handleDraftDeleted}
        />
      )}
      <Toast message={toast} />
      <LeaveDialog
        ref={leaveRef}
        isEdit={isEdit}
        isPending={isSaving}
        onDiscard={handleDiscard}
        onSave={handleLeaveSave}
      />
    </div>
  );
}

'use client';

import { useEffect, useRef, useState } from 'react';
import { FolderOpen } from 'lucide-react';

import { DraftDialog, formatHeaderTime, useDrafts, type Draft } from './DraftDialog';
import { EditorSection } from './EditorSection';
import { ImageSection } from './ImageSection';
import { LeaveDialog } from './LeaveDialog';
import { ToolSection } from './ToolSection';
import { CATEGORY_TOOLS, WORK_TYPES } from './form-options';

type PostFormProps = {
  isEdit?: boolean;
};

const BOX = 'flex flex-col gap-(--space-xs) rounded-(--radius-md) border border-transparent bg-(--bg-default) p-(--space-md)';
const ERROR = 'border-(--point-error)!';
const VISIBILITIES = [
  { id: 'public', label: '전체 공개', description: '피드와 개인 블로그에 모두 노출돼요.' },
  { id: 'private', label: '비공개', description: '다른 사용자에게는 보이지 않아요.' },
];
const BUTTON = 'type-caption cursor-pointer rounded-(--radius-sm) border border-(--border-default) px-(--space-sm) py-(--space-xs)';

export function PostForm({ isEdit = false }: PostFormProps) {
  const leaveRef = useRef<HTMLDialogElement>(null);
  const draftRef = useRef<HTMLDialogElement>(null);
  const [title, setTitle] = useState(isEdit ? '캠퍼스 예술제 공식 포스터 & 굿즈 패키지 작업물' : '');
  const [category, setCategory] = useState('시각/편집');
  const [body, setBody] = useState('');
  const [visibility, setVisibility] = useState('public');
  const [workType, setWorkType] = useState('프로젝트');
  const [draftId, setDraftId] = useState<string | null>(null);
  const [savedAt, setSavedAt] = useState<number | null>(null);
  const [saving, setSaving] = useState(false);
  const { drafts, save } = useDrafts();

  // 페이지를 떠날 때 열려 있던 팝업을 닫는다. (안 닫으면 다시 들어왔을 때 팝업이 화면 맨 아래에 그냥 떠 있다)
  useEffect(() => {
    const leave = leaveRef.current;
    const draft = draftRef.current;
    const closeAll = () => { leave?.close(); draft?.close(); };
    window.addEventListener('pageshow', closeAll);
    return () => {
      window.removeEventListener('pageshow', closeAll);
      closeAll();
    };
  }, []);
  const [hasError, setHasError] = useState(false);

  const saveDraft = () => {
    const id = draftId ?? `draft-${Date.now()}`;
    const now = Date.now();
    save({ id, title, category, workType, body, visibility, savedAt: now });
    setDraftId(id);
    setSavedAt(now);
    return now;
  };

  const handleDraftClick = () => {
    saveDraft();
    setSaving(true);
    setTimeout(() => setSaving(false), 600);
  };

  const handleDraftSelect = (draft: Draft) => {
    setTitle(draft.title);
    setCategory(draft.category);
    setWorkType(draft.workType);
    setBody(draft.body);
    setVisibility(draft.visibility);
    setDraftId(draft.id);
    setSavedAt(draft.savedAt);
    draftRef.current?.close();
  };

  return (
    <div className="min-h-screen bg-(--bg-sub) pb-(--space-lg) text-(--text-default)">
      <div className="flex flex-wrap items-center gap-(--space-sm) bg-(--bg-default) px-(--space-lg) py-(--space-sm)">
        <button type="button" className={BUTTON} onClick={() => leaveRef.current?.showModal()}>나가기</button>
        <h1 className="type-subheading">{isEdit ? '포트폴리오 수정' : '새 포트폴리오 작성'}</h1>
        {!isEdit && (
          <>
            <span className="type-caption ml-auto flex flex-col items-end text-(--text-muted)">
              <span>{saving ? '임시저장 중...' : savedAt ? '임시저장 됨' : '임시저장 안 됨'}</span>
              {savedAt && !saving && <span>{formatHeaderTime(savedAt)}</span>}
            </span>
            <button type="button" className={BUTTON} style={{ display: 'inline-flex', flexDirection: 'row', alignItems: 'center', gap: 6, whiteSpace: 'nowrap' }} onClick={() => draftRef.current?.showModal()}><FolderOpen size={16} />임시저장 된 글 ({drafts.length})</button>
            <button type="button" className={`${BUTTON} bg-(--point-purple) text-(--text-inverse)`} onClick={handleDraftClick}>임시저장</button>
          </>
        )}
        <button type="button" className={`${BUTTON} bg-(--button-primary) text-(--text-inverse) ${isEdit ? 'ml-auto' : ''}`} onClick={() => setHasError(!title.trim() || !body.trim())}>
          {isEdit ? '저장하기' : '게시하기'}
        </button>
      </div>

      <div className="mx-auto mt-(--space-md) flex max-w-240 flex-col gap-(--space-sm) px-(--space-sm)">
      {hasError && (
        <p role="alert" className={`${ERROR} type-caption rounded-(--radius-sm) border bg-(--point-error-bg) p-(--space-sm) text-(--point-error)`}>입력값을 확인한 뒤 다시 게시해 주세요.</p>
      )}
      <section className={BOX}>
        <h2 className="type-subheading">카테고리 분류 (필수)</h2>
        <label>카테고리
          <select className="input" value={category} onChange={(event) => setCategory(event.target.value)}>
            {Object.keys(CATEGORY_TOOLS).map((name) => <option key={name}>{name}</option>)}
          </select>
        </label>
        <label>작업유형
          <select className="input" value={workType} onChange={(event) => setWorkType(event.target.value)}>
            {WORK_TYPES.map((name) => <option key={name}>{name}</option>)}
          </select>
        </label>
      </section>

      <ToolSection key={category} category={category} />

      <section className={`${BOX} ${hasError && !title.trim() ? ERROR : ''}`}>
        <div className="flex justify-between">
          <label className="type-subheading" htmlFor="title">제목 (필수)</label>
          <span className="type-caption text-(--text-muted)">{title.length}/60자</span>
        </div>
        <input id="title" className="input" maxLength={60} placeholder="포트폴리오 제목을 입력해 주세요 (예: 실시간 스터디 매칭 서비스 UX 설계)" value={title} onChange={(event) => setTitle(event.target.value)} />
        {hasError && !title.trim() && <p className="input-error-message">제목을 입력해 주세요.</p>}
      </section>

      <ImageSection hasError={hasError} />

      <EditorSection body={body} hasError={hasError && !body.trim()} onChange={setBody} />

      <fieldset className={BOX}>
        <legend className="type-subheading float-left">공개 범위</legend>
        {VISIBILITIES.map((item) => (
          <label key={item.id} className={`flex gap-(--space-xs) rounded-(--radius-sm) p-(--space-sm) ${visibility === item.id ? 'bg-(--point-purple) text-(--text-inverse)' : 'bg-(--bg-sub)'}`}>
            <input type="radio" name="visibility" checked={visibility === item.id} onChange={() => setVisibility(item.id)} />
            <span>{item.label}<span className="type-caption block">{item.description}</span></span>
          </label>
        ))}
      </fieldset>
      </div>

      <DraftDialog ref={draftRef} onSelect={handleDraftSelect} />
      <LeaveDialog ref={leaveRef} isEdit={isEdit} onSaveDraft={saveDraft} />
    </div>
  );
}

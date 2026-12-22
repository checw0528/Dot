'use client';

import { useState, useSyncExternalStore, type Ref } from 'react';
import { FolderOpen, Trash2, X } from 'lucide-react';

export type Draft = {
  id: string;
  title: string;
  category: string;
  workType: string;
  body: string;
  visibility: string;
  savedAt: number;
};

const KEY = 'dot-drafts';
const seed = (id: string, title: string, y: number, m: number, d: number, h: number, min: number): Draft => ({
  id, title, category: '시각/편집', workType: '프로젝트', body: '', visibility: 'public', savedAt: new Date(y, m - 1, d, h, min).getTime(),
});
const SEED_DRAFTS: Draft[] = [
  seed('d1', '', 2026, 3, 22, 14, 32),
  seed('d2', '실시간 스터디 매칭 서비스 UX 설계', 2026, 3, 20, 19, 10),
  seed('d3', '캠퍼스 중고거래 앱 UX 리뉴얼 회고', 2026, 2, 11, 9, 15),
];

let cache: Draft[] | null = null;
const listeners = new Set<() => void>();

function persist(list: Draft[]) {
  cache = list;
  try { localStorage.setItem(KEY, JSON.stringify(list)); } catch { /* 저장소를 못 쓰면 메모리에만 보관 */ }
  listeners.forEach((fn) => fn());
}

function getSnapshot(): Draft[] {
  if (cache) return cache;
  try {
    const raw = localStorage.getItem(KEY);
    if (raw === null) { persist(SEED_DRAFTS); return cache!; }
    cache = JSON.parse(raw) as Draft[];
  } catch {
    cache = SEED_DRAFTS;
  }
  return cache!;
}

function subscribe(fn: () => void) {
  listeners.add(fn);
  return () => { listeners.delete(fn); };
}

export function useDrafts() {
  const raw = useSyncExternalStore(subscribe, getSnapshot, () => SEED_DRAFTS);
  const drafts = [...raw].sort((a, b) => b.savedAt - a.savedAt);
  const save = (draft: Draft) => persist([...getSnapshot().filter((item) => item.id !== draft.id), draft]);
  const remove = (id: string) => persist(getSnapshot().filter((item) => item.id !== id));
  return { drafts, save, remove };
}

const pad = (n: number) => String(n).padStart(2, '0');
export function formatListTime(ts: number) {
  const d = new Date(ts);
  return `${d.getFullYear()}.${pad(d.getMonth() + 1)}.${pad(d.getDate())} ${pad(d.getHours())}:${pad(d.getMinutes())}`;
}
export function formatHeaderTime(ts: number) {
  const d = new Date(ts);
  const h = d.getHours();
  return `${d.getFullYear()}.${pad(d.getMonth() + 1)}.${pad(d.getDate())} ${h < 12 ? '오전' : '오후'} ${h % 12 || 12}:${pad(d.getMinutes())}`;
}

const CSS = `
.dd-dialog { width: 800px; max-width: calc(100vw - 32px); margin: auto; padding: 0; border: 0; border-radius: 12px; background: var(--bg-default); color: var(--text-default); }
.dd-dialog::backdrop { background: rgba(0,0,0,.4); }
.dd-wrap { display: flex; flex-direction: column; padding: 24px 32px 32px; }
.dd-head { display: flex; align-items: center; justify-content: space-between; padding-bottom: 16px; }
.dd-title { display: flex; align-items: center; gap: 8px; font-size: 20px; font-weight: 700; }
.dd-icon-btn { display: grid; place-items: center; width: 32px; height: 32px; border: 0; background: none; cursor: pointer; border-radius: 8px; }
.dd-list { list-style: none; margin: 0; padding: 0; max-height: 480px; overflow-y: auto; }
.dd-row { padding: 20px 0; border-top: 1px solid var(--border-default); }
.dd-row-main { display: flex; align-items: center; gap: 12px; }
.dd-info { flex: 1; min-width: 0; }
.dd-name { font-size: 16px; font-weight: 600; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.dd-name.is-empty { font-style: italic; font-weight: 400; color: var(--text-muted); }
.dd-sub { margin-top: 4px; font-size: 13px; color: var(--text-muted); }
.dd-continue { height: 36px; padding: 0 16px; border: 0; border-radius: 8px; background: #363435; color: #fff; font-size: 14px; font-weight: 600; cursor: pointer; }
.dd-trash { display: grid; place-items: center; width: 36px; height: 36px; border: 1px solid var(--border-default); border-radius: 8px; background: var(--bg-default); cursor: pointer; }
.dd-trash.is-active { background: #fef2f2; border-color: #fef2f2; color: #dc2626; }
.dd-confirm { display: flex; align-items: center; gap: 8px; margin-top: 12px; padding: 12px 16px; border-radius: 8px; background: #f4f4f5; }
.dd-confirm p { flex: 1; margin: 0; font-size: 14px; color: #dc2626; }
.dd-cancel { height: 32px; padding: 0 14px; border: 1px solid var(--border-default); border-radius: 8px; background: #fff; font-size: 13px; cursor: pointer; }
.dd-delete { height: 32px; padding: 0 14px; border: 0; border-radius: 8px; background: #dc2626; color: #fff; font-size: 13px; font-weight: 600; cursor: pointer; }
.dd-empty { display: flex; flex-direction: column; align-items: center; gap: 8px; padding: 56px 0 40px; border: 1px solid var(--border-default); border-radius: 12px; text-align: center; }
.dd-empty h3 { margin: 0; font-size: 18px; font-weight: 700; }
.dd-empty p { margin: 0; font-size: 14px; color: var(--text-muted); line-height: 1.5; }
.dd-close { margin-top: 24px; height: 40px; padding: 0 32px; border: 0; border-radius: 8px; background: #000; color: #fff; font-size: 14px; font-weight: 600; cursor: pointer; }
`;

type DraftDialogProps = {
  ref: Ref<HTMLDialogElement>;
  onSelect: (draft: Draft) => void;
};

export function DraftDialog({ ref, onSelect }: DraftDialogProps) {
  const { drafts, remove } = useDrafts();
  const [deletingId, setDeletingId] = useState<string | null>(null);

  return (
    <dialog ref={ref} className="dd-dialog" onClose={() => setDeletingId(null)}>
      <style>{CSS}</style>
      <div className="dd-wrap">
        <form method="dialog" className="dd-head">
          <h2 className="dd-title"><FolderOpen size={22} />임시저장된 글 불러오기 ({drafts.length})</h2>
          <button type="submit" className="dd-icon-btn" aria-label="닫기"><X size={20} /></button>
        </form>

        {drafts.length === 0 ? (
          <form method="dialog" className="dd-empty">
            <h3>임시저장된 글이 없어요</h3>
            <p>작성 중에 [임시저장]을 누르면<br />여기에서 이어서 쓸 수 있어요.</p>
            <button type="submit" className="dd-close">나가기</button>
          </form>
        ) : (
          <ul className="dd-list">
            {drafts.map((draft, index) => (
              <li key={draft.id} className="dd-row">
                <div className="dd-row-main">
                  <div className="dd-info">
                    <p className={`dd-name ${draft.title ? '' : 'is-empty'}`}>{draft.title || '제목 없음'}</p>
                    <p className="dd-sub">마지막 저장: {formatListTime(draft.savedAt)}{index === 0 ? ' (가장 최근)' : ''}</p>
                  </div>
                  <button type="button" className="dd-continue" onClick={() => onSelect(draft)}>이어서 쓰기</button>
                  <button type="button" className={`dd-trash ${deletingId === draft.id ? 'is-active' : ''}`} aria-label="삭제" onClick={() => setDeletingId(draft.id)}><Trash2 size={18} /></button>
                </div>
                {deletingId === draft.id && (
                  <div className="dd-confirm" role="alert">
                    <p>삭제하면 복구할 수 없어요. 정말 삭제할까요?</p>
                    <button type="button" className="dd-cancel" onClick={() => setDeletingId(null)}>취소</button>
                    <button type="button" className="dd-delete" onClick={() => { remove(draft.id); setDeletingId(null); }}>삭제 확인</button>
                  </div>
                )}
              </li>
            ))}
          </ul>
        )}
      </div>
    </dialog>
  );
}

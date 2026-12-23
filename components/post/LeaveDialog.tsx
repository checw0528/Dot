'use client';

import type { Ref } from 'react';
import { ListPlus, TriangleAlert, X } from 'lucide-react';

type LeaveDialogProps = {
  ref: Ref<HTMLDialogElement>;
  isEdit: boolean;
  isPending: boolean;
  onDiscard: () => void;
  onSave: () => void;
};

const CSS = `
.ld-dialog { width: 500px; max-width: calc(100vw - 32px); margin: auto; padding: 0; border: 0; border-radius: 12px; background: var(--bg-default); color: var(--text-default); }
.ld-dialog::backdrop { background: rgba(0,0,0,.4); }
.ld-wrap { padding: 24px; }
.ld-head { display: flex; align-items: center; gap: 8px; }
.ld-head h2 { margin: 0 auto 0 0; font-size: 18px; font-weight: 700; }
.ld-x { display: grid; place-items: center; width: 28px; height: 28px; border: 0; background: none; cursor: pointer; }
.ld-desc { margin: 16px 0; font-size: 14px; line-height: 1.6; }
.ld-box { display: flex; align-items: center; gap: 10px; margin-bottom: 24px; padding: 14px 16px; border: 1px solid var(--border-default); border-radius: 12px; background: #f4f4f5; font-size: 14px; line-height: 1.5; }
.ld-box.is-edit { justify-content: center; text-align: center; border-color: #231f20; }
.ld-actions { display: flex; justify-content: center; gap: 8px; }
.ld-btn { display: inline-flex; align-items: center; justify-content: center; height: 40px; padding: 0 16px; border: 1px solid transparent; border-radius: 8px; font-size: 14px; font-weight: 700; cursor: pointer; text-decoration: none; }
.ld-stay { background: #fff; border-color: var(--border-default); }
.ld-discard { background: #fef2f2; color: #dc2626; }
.ld-primary { background: #000; color: #fff; }
`;

export function LeaveDialog({ ref, isEdit, isPending, onDiscard, onSave }: LeaveDialogProps) {
  return (
    <dialog ref={ref} aria-label="나가기 확인" className="ld-dialog">
      <style>{CSS}</style>
      <div className="ld-wrap">
        <form method="dialog" className="ld-head">
          <TriangleAlert size={22} color="#dc2626" />
          <h2>저장하지 않은 내용이 사라져요</h2>
          <button type="submit" className="ld-x" aria-label="닫기">
            <X size={20} />
          </button>
        </form>
        {isEdit ? (
          <>
            <div className="ld-box is-edit" style={{ marginTop: 16 }}>
              <p style={{ margin: 0 }}>
                지금 나가시면 수정한 내용이 반영되지 않아요.
                <br />
                저장하면 게시 상태 그대로 수정 내용이 반영돼요.
              </p>
            </div>
          </>
        ) : (
          <>
            <p className="ld-desc">
              작성 중인 포트폴리오 내용이 아직 저장되지 않았어요. 지금 나가시면 입력한 제목과 첨부
              이미지가 모두 사라져요.
            </p>
            <div className="ld-box">
              <ListPlus size={20} />
              <p style={{ margin: 0 }}>
                <b>임시저장</b>을 선택하면 작성 중인 내용을 보관하고 언제든지 이어서 작성할 수
                있어요.
              </p>
            </div>
          </>
        )}
        <form method="dialog" className="ld-actions">
          <button type="submit" className="ld-btn ld-stay">
            {isEdit ? '계속 수정' : '계속 작성'}
          </button>
          <button
            type="button"
            className="ld-btn ld-discard"
            disabled={isPending}
            onClick={onDiscard}
          >
            저장 안 하고 나가기
          </button>
          <button type="button" className="ld-btn ld-primary" disabled={isPending} onClick={onSave}>
            {isPending ? '저장 중...' : isEdit ? '저장 후 나가기' : '임시저장 후 나가기'}
          </button>
        </form>
      </div>
    </dialog>
  );
}

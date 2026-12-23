'use client';

import { useState } from 'react';

import { MAX_MEMO_LENGTH } from './schemas';

type MemoFieldProps = {
  defaultMemo: string;
};

export function MemoField({ defaultMemo }: MemoFieldProps) {
  const [memo, setMemo] = useState(defaultMemo);

  return (
    <label className="flex flex-col gap-1.5">
      <span className="flex items-center justify-between leading-4.5">
        <span className="font-bold">메모</span>
        <span className="text-(length:--fs-caption) font-medium text-(--text-sub)">
          {memo.length} / {MAX_MEMO_LENGTH}자
        </span>
      </span>
      <textarea
        name="memo"
        value={memo}
        maxLength={MAX_MEMO_LENGTH}
        placeholder="최종 발표 자료 PDF 및 시연 영상 링크 업로드 마감"
        onChange={(event) => setMemo(event.target.value)}
        className="h-22 resize-none rounded-lg border border-(--border-default) px-3 py-2.5 leading-5.5 outline-none placeholder:text-(--text-muted) focus:border-(--point-purple)"
      />
    </label>
  );
}

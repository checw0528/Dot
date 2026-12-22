'use client';

import { useState } from 'react';

import { ToolFieldChips } from './ToolFieldChips';

import type { Tool } from './types';

type ToolRowProps = {
  order: number;
  tool: Tool;
  fields: string[];
  onDelete: (tool: Tool) => void;
};

export function ToolRow({ order, tool, fields, onDelete }: ToolRowProps) {
  // 저장 전까지는 이 줄에서만 바뀐 분야를 기억한다
  const [changedFields, setChangedFields] = useState<string[] | null>(null);

  return (
    <li className="grid min-h-17 grid-cols-12 items-center gap-(--space-xs) border-t border-(--border-default) px-(--space-sm) py-3">
      <span className="px-1">{String(order).padStart(2, '0')}</span>
      <span className="col-span-3 text-(length:--fs-body-sub) leading-4.5 font-bold">
        {tool.name}
      </span>
      <ToolFieldChips
        fields={fields}
        selectedFields={changedFields ?? tool.fields}
        onChange={setChangedFields}
      />
      <span className="col-span-2 text-(--text-link)">노출 중</span>
      <div className="col-span-2 text-right">
        <button
          type="button"
          onClick={() => onDelete(tool)}
          className="h-6 cursor-pointer rounded-lg bg-(--point-error-bg) px-2.5 text-(--point-error)"
        >
          삭제
        </button>
      </div>
    </li>
  );
}

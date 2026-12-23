import { clsx } from 'clsx';

import { DragHandle } from './DragHandle';
import { MAX_TOOL_NAME_LENGTH } from './schemas';
import { SettingNameInput } from './SettingNameInput';
import { ToolFieldChips } from './ToolFieldChips';

import type { CSSProperties } from 'react';
import type { NamedItem, Tool } from './types';
import type { DragHandleProps } from './useDragSort';

type ToolRowProps = {
  order: number;
  tool: Tool; // 고친 내용이 있으면 고친 값
  isUnsaved: boolean;
  isDragging: boolean;
  categories: NamedItem[];
  handleProps: DragHandleProps;
  style?: CSSProperties;
  onChange: (tool: Tool) => void;
  onDelete: () => void;
};

export function ToolRow({
  order,
  tool,
  isUnsaved,
  isDragging,
  categories,
  handleProps,
  style,
  onChange,
  onDelete,
}: ToolRowProps) {
  return (
    <li
      style={style}
      className={clsx(
        'grid min-h-17 grid-cols-12 items-center gap-(--space-xs) border-t border-(--border-default) bg-(--bg-default) px-(--space-sm) py-3',
        isDragging && 'shadow-lg',
      )}
    >
      <div className="flex items-center gap-1">
        <DragHandle name={tool.name} {...handleProps} />
        {String(order).padStart(2, '0')}
      </div>
      <div className="col-span-3 flex">
        <SettingNameInput
          label={`도구 ${order}번 이름`}
          name={tool.name}
          maxLength={MAX_TOOL_NAME_LENGTH}
          isUnsaved={isUnsaved}
          onChange={(name) => onChange({ ...tool, name })}
        />
      </div>
      <ToolFieldChips
        categories={categories}
        selectedIds={tool.categoryIds}
        onChange={(categoryIds) => onChange({ ...tool, categoryIds })}
      />
      <div className="col-span-2">
        <button
          type="button"
          title={tool.isActive ? '누르면 노출을 중지해요' : '누르면 다시 노출해요'}
          onClick={() => onChange({ ...tool, isActive: !tool.isActive })}
          className={clsx(
            'cursor-pointer',
            tool.isActive ? 'text-(--text-link)' : 'text-(--text-muted)',
          )}
        >
          {tool.isActive ? '노출 중' : '노출 중지'}
        </button>
      </div>
      <div className="col-span-2 text-right">
        <button
          type="button"
          aria-label={`${tool.name} 삭제`}
          onClick={onDelete}
          className="h-6 cursor-pointer rounded-lg bg-(--point-error-bg) px-2.5 text-(--point-error)"
        >
          삭제
        </button>
      </div>
    </li>
  );
}

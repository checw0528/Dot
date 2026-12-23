import { clsx } from 'clsx';

import { MoveButtons } from './MoveButtons';
import { MAX_TOOL_NAME_LENGTH } from './schemas';
import { SettingNameInput } from './SettingNameInput';
import { ToolFieldChips } from './ToolFieldChips';

import type { MoveDirection } from './setting-order';
import type { NamedItem, Tool } from './types';

type ToolRowProps = {
  order: number;
  isLast: boolean;
  tool: Tool; // 고친 내용이 있으면 고친 값
  isChanged: boolean;
  categories: NamedItem[];
  onChange: (tool: Tool) => void;
  onMove: (direction: MoveDirection) => void;
  onDelete: () => void;
};

export function ToolRow({
  order,
  isLast,
  tool,
  isChanged,
  categories,
  onChange,
  onMove,
  onDelete,
}: ToolRowProps) {
  return (
    <li className="grid min-h-17 grid-cols-12 items-center gap-(--space-xs) border-t border-(--border-default) px-(--space-sm) py-3">
      <div className="flex items-center gap-1">
        <MoveButtons name={tool.name} isFirst={order === 1} isLast={isLast} onMove={onMove} />
        {String(order).padStart(2, '0')}
      </div>
      <div className="col-span-3 flex">
        <SettingNameInput
          id={order}
          name={tool.name}
          maxLength={MAX_TOOL_NAME_LENGTH}
          isChanged={isChanged}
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

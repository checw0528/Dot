'use client';

import { useState } from 'react';

import { MAX_CUSTOM_TOOLS, MAX_TOOL_LENGTH } from './schemas';

import type { Option, ToolOption } from './types';

type ToolSectionProps = {
  category: Option | null;
  tools: ToolOption[];
  toolIds: number[];
  customTools: string[];
  onToolIdsChange: (toolIds: number[]) => void;
  onCustomToolsChange: (customTools: string[]) => void;
};

const CHIP =
  'type-caption cursor-pointer rounded-(--radius-sm) border border-(--border-default) px-(--space-sm) py-(--space-xs)';

export function ToolSection({
  category,
  tools,
  toolIds,
  customTools,
  onToolIdsChange,
  onCustomToolsChange,
}: ToolSectionProps) {
  const [toolName, setToolName] = useState('');
  const [notice, setNotice] = useState('');

  // 카테고리를 바꿔도 이미 고른 도구는 계속 보여줍니다.
  const visibleTools = tools.filter(
    (tool) => !category || tool.categoryIds.includes(category.id) || toolIds.includes(tool.id),
  );

  const handleToolClick = (toolId: number) =>
    onToolIdsChange(
      toolIds.includes(toolId) ? toolIds.filter((id) => id !== toolId) : [...toolIds, toolId],
    );

  const handleToolAdd = () => {
    const name = toolName.trim();
    const isSame = (value: string) => value.toLowerCase() === name.toLowerCase();
    if (!name) return setNotice('추가할 도구 이름을 입력해 주세요.');
    if (name.length > MAX_TOOL_LENGTH)
      return setNotice(`도구 이름은 ${MAX_TOOL_LENGTH}자까지 쓸 수 있어요.`);
    const sharedTool = tools.find((tool) => isSame(tool.name));
    if (sharedTool) {
      if (!toolIds.includes(sharedTool.id)) onToolIdsChange([...toolIds, sharedTool.id]);
    } else {
      if (customTools.some(isSame)) return setNotice('이미 추가한 도구예요.');
      if (customTools.length >= MAX_CUSTOM_TOOLS)
        return setNotice(`직접 추가는 최대 ${MAX_CUSTOM_TOOLS}개까지 가능해요.`);
      onCustomToolsChange([...customTools, name]);
    }
    setToolName('');
    setNotice('');
  };

  return (
    <section className="flex flex-col gap-(--space-xs) rounded-(--radius-md) bg-(--bg-default) p-(--space-md)">
      <div className="flex flex-wrap items-center gap-(--space-xs)">
        <h2 className="type-subheading">사용 도구</h2>
        <input
          className="input max-w-64"
          aria-label="도구 직접 입력"
          placeholder="직접 입력하여 추가 (최대 20자)"
          value={toolName}
          onChange={(event) => {
            setToolName(event.target.value);
            setNotice('');
          }}
          onKeyDown={(event) => {
            if (event.key === 'Enter') {
              event.preventDefault();
              handleToolAdd();
            }
          }}
        />
        <button
          type="button"
          className={`${CHIP} bg-(--point-purple-dark) text-(--text-inverse)`}
          onClick={handleToolAdd}
        >
          도구 추가
        </button>
      </div>
      <p className="type-caption flex justify-between text-(--text-muted)">
        <span>{category ? `${category.name} 기본 도구` : '전체 도구'} (다중 선택 가능)</span>
        <span>선택 {toolIds.length + customTools.length}개</span>
      </p>
      <div className="flex flex-wrap gap-(--space-xs)">
        {visibleTools.map((tool) => (
          <button
            key={tool.id}
            type="button"
            aria-pressed={toolIds.includes(tool.id)}
            className={`${CHIP} ${toolIds.includes(tool.id) ? 'bg-(--point-purple) text-(--text-inverse)' : ''}`}
            onClick={() => handleToolClick(tool.id)}
          >
            {tool.name}
          </button>
        ))}
      </div>
      <p className="type-caption flex justify-between border-t border-(--border-default) pt-(--space-xs) text-(--text-muted)">
        <span>직접 추가한 도구 {customTools.length} / 5개 (이 게시글에만 표시)</span>
        <span>직접 추가 최대 5개 · 도구당 20자 이내</span>
      </p>
      {notice && (
        <p role="alert" className="input-error-message">
          {notice}
        </p>
      )}
      <div className="flex flex-wrap gap-(--space-xs)">
        {customTools.map((tool) => (
          <button
            key={tool}
            type="button"
            className={`${CHIP} border-dashed`}
            onClick={() => onCustomToolsChange(customTools.filter((item) => item !== tool))}
          >
            {tool} × 삭제
          </button>
        ))}
      </div>
    </section>
  );
}

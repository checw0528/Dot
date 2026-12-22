'use client';

import { useState } from 'react';

import { CATEGORY_TOOLS } from './form-options';

type ToolSectionProps = {
  category: string;
};

const CHIP = 'type-caption cursor-pointer rounded-(--radius-sm) border border-(--border-default) px-(--space-sm) py-(--space-xs)';

export function ToolSection({ category }: ToolSectionProps) {
  const [selectedTools, setSelectedTools] = useState<string[]>([]);
  const [customTools, setCustomTools] = useState<string[]>([]);
  const [toolName, setToolName] = useState('');
  const [notice, setNotice] = useState('');

  const handleToolClick = (tool: string) =>
    setSelectedTools((prev) => (prev.includes(tool) ? prev.filter((item) => item !== tool) : [...prev, tool]));

  const handleToolAdd = () => {
    const name = toolName.trim();
    if (!name) return setNotice('추가할 도구 이름을 입력해 주세요.');
    if (customTools.length >= 5) return setNotice('직접 추가는 최대 5개까지 가능해요.');
    if (customTools.includes(name)) return setNotice('이미 추가한 도구예요.');
    setCustomTools([...customTools, name]);
    setToolName('');
    setNotice('');
  };

  return (
    <section className="flex flex-col gap-(--space-xs) rounded-(--radius-md) bg-(--bg-default) p-(--space-md)">
      <div className="flex flex-wrap items-center gap-(--space-xs)">
        <h2 className="type-subheading">사용 도구 (post_tools)</h2>
        <input className="input max-w-64" aria-label="도구 직접 입력" maxLength={20} placeholder="직접 입력하여 추가 (최대 20자)" value={toolName} onChange={(event) => { setToolName(event.target.value); setNotice(''); }} onKeyDown={(event) => { if (event.key === 'Enter') { event.preventDefault(); handleToolAdd(); } }} />
        <button type="button" className={`${CHIP} bg-(--point-purple-dark) text-(--text-inverse)`} onClick={handleToolAdd}>도구 추가</button>
      </div>
      <p className="type-caption flex justify-between text-(--text-muted)">
        <span>{category} 기본 도구 (다중 선택 가능)</span>
        <span>선택 {selectedTools.length}개</span>
      </p>
      <div className="flex flex-wrap gap-(--space-xs)">
        {CATEGORY_TOOLS[category].map((tool) => (
          <button key={tool} type="button" aria-pressed={selectedTools.includes(tool)} className={`${CHIP} ${selectedTools.includes(tool) ? 'bg-(--point-purple) text-(--text-inverse)' : ''}`} onClick={() => handleToolClick(tool)}>{tool}</button>
        ))}
      </div>
      <p className="type-caption flex justify-between border-t border-(--border-default) pt-(--space-xs) text-(--text-muted)">
        <span>직접 추가한 도구 {customTools.length} / 5개 (이 게시글에만 표시)</span>
        <span>직접 추가 최대 5개 · 도구당 20자 이내</span>
      </p>
      {notice && <p role="alert" className="input-error-message">{notice}</p>}
      <div className="flex flex-wrap gap-(--space-xs)">
        {customTools.map((tool) => (
          <button key={tool} type="button" className={`${CHIP} border-dashed`} onClick={() => setCustomTools(customTools.filter((item) => item !== tool))}>{tool} × 삭제</button>
        ))}
      </div>
    </section>
  );
}

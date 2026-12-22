'use client';

import { useState } from 'react';

import { ToolFieldChips } from './ToolFieldChips';

import type { KeyboardEvent, SubmitEvent } from 'react';

type NewToolFormProps = {
  order: number;
  fields: string[];
  defaultFields: string[];
  existingNames: string[];
  onAdd: (name: string, fields: string[]) => void;
  onClose: () => void;
};

export function NewToolForm({
  order,
  fields,
  defaultFields,
  existingNames,
  onAdd,
  onClose,
}: NewToolFormProps) {
  const [name, setName] = useState('');
  const [selectedFields, setSelectedFields] = useState(defaultFields);
  const [errorMessage, setErrorMessage] = useState('');

  const handleSubmit = (event: SubmitEvent<HTMLFormElement>) => {
    event.preventDefault();
    const newName = name.trim();
    if (!newName) {
      setErrorMessage('도구명을 입력해 주세요.');
      return;
    }
    if (existingNames.some((existing) => existing.toLowerCase() === newName.toLowerCase())) {
      setErrorMessage('이미 있는 도구예요.');
      return;
    }
    onAdd(newName, selectedFields);
  };

  const handleKeyDown = (event: KeyboardEvent) => {
    if (event.key === 'Escape') onClose();
  };

  return (
    <form
      onSubmit={handleSubmit}
      onKeyDown={handleKeyDown}
      className="absolute inset-x-0 bottom-0 grid min-h-17 grid-cols-12 items-center gap-(--space-xs) border-t border-(--border-default) bg-(--bg-sub) px-(--space-sm) py-3"
    >
      <span className="px-1">{String(order).padStart(2, '0')}</span>
      <div className="col-span-3 pr-(--space-sm)">
        <input
          type="text"
          autoFocus
          value={name}
          aria-label="새 도구명"
          aria-invalid={errorMessage ? true : undefined}
          aria-describedby={errorMessage ? 'new-tool-error' : undefined}
          placeholder="도구명 직접 입력"
          onChange={(event) => {
            setName(event.target.value);
            setErrorMessage('');
          }}
          className="h-7.5 w-full rounded-lg border border-(--border-default) bg-(--bg-default) px-3 font-normal outline-none placeholder:text-(--text-sub) focus:border-(--point-purple) aria-invalid:border-(--point-error)"
        />
        {errorMessage && (
          <p id="new-tool-error" role="alert" className="mt-1 text-(--point-error)">
            {errorMessage}
          </p>
        )}
      </div>
      <ToolFieldChips
        fields={fields}
        selectedFields={selectedFields}
        onChange={setSelectedFields}
      />
      <span className="col-span-2 text-(--text-link)">노출 중</span>
      <div className="col-span-2 text-right">
        <button
          type="submit"
          className="h-6 cursor-pointer rounded-lg bg-(--bg-strong) px-2.5 text-(--text-inverse)"
        >
          추가
        </button>
      </div>
    </form>
  );
}

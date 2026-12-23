'use client';

import { useState } from 'react';
import { X } from 'lucide-react';

import { PRIVACY_TERMS, SERVICE_TERMS } from './terms-content';

const TABS = [
  { id: 'service', label: '서비스 이용약관 (필수)', terms: SERVICE_TERMS },
  { id: 'privacy', label: '개인정보 처리방침 (필수)', terms: PRIVACY_TERMS },
];

type TermsModalProps = {
  id: string;
};

// 여는 쪽 버튼에 popoverTarget={id}를 넣으면 열린다 (브라우저 기본 popover 기능)
export function TermsModal({ id }: TermsModalProps) {
  const [activeTabId, setActiveTabId] = useState('service');
  const activeTab = TABS.find((tab) => tab.id === activeTabId) ?? TABS[0];

  return (
    <div
      id={id}
      popover="auto"
      role="dialog"
      aria-labelledby={`${id}-title`}
      className="m-auto h-170 max-h-dvh w-full max-w-160 flex-col gap-(--space-sm) rounded-(--radius-md) border border-(--border-default) bg-(--bg-default) p-(--space-md) text-(--text-default) backdrop:bg-(--bg-sub) open:flex"
    >
      <header className="flex items-start justify-between border-b border-(--border-default) pb-(--space-xs)">
        <div className="flex flex-col gap-0.5">
          <h2 id={`${id}-title`} className="text-(length:--fs-h4) leading-6.5 font-bold">
            회원가입 약관 전문
          </h2>
          <p className="text-(length:--fs-caption) leading-4 font-medium text-(--point-purple-dark)">
            시행일 2026.12.01 · DOT 서비스 기준
          </p>
        </div>
        <button
          type="button"
          popoverTarget={id}
          popoverTargetAction="hide"
          aria-label="약관 팝업 닫기"
          className="flex size-8 cursor-pointer items-center justify-center text-(--text-sub)"
        >
          <X className="size-4" />
        </button>
      </header>

      <div className="grid grid-cols-2 gap-1 pb-(--space-xs) text-(length:--fs-caption) leading-4 font-medium">
        {TABS.map((tab) => (
          <button
            key={tab.id}
            type="button"
            aria-pressed={tab.id === activeTab.id}
            onClick={() => setActiveTabId(tab.id)}
            className="min-h-8 cursor-pointer text-(--text-sub) aria-pressed:bg-(--bg-charcoal) aria-pressed:text-(--text-inverse)"
          >
            {tab.label}
          </button>
        ))}
      </div>

      <div
        key={activeTab.id}
        tabIndex={0}
        className="flex min-h-0 flex-1 flex-col gap-(--space-sm) overflow-y-auto border border-(--border-default) p-(--space-sm)"
      >
        {activeTab.terms.map((term) => (
          <article key={term.title} className="flex flex-col gap-1">
            <h3 className="text-(length:--fs-body) leading-6 font-bold">{term.title}</h3>
            <p className="text-(length:--fs-body-sub) leading-5.5 text-(--text-sub)">{term.body}</p>
          </article>
        ))}
      </div>

      <footer className="flex flex-wrap items-center justify-between gap-(--space-xs) border-t border-(--border-default) pt-(--space-xs)">
        <p className="text-(length:--fs-caption) leading-4 font-medium text-(--text-sub)">
          전문 내용을 확인한 뒤 동의를 진행해 주세요.
        </p>
        <div className="ml-auto flex gap-(--space-xs) text-(length:--fs-body-sub) leading-5 font-bold">
          <button
            type="button"
            popoverTarget={id}
            popoverTargetAction="hide"
            className="h-10.5 cursor-pointer rounded-(--radius-sm) border border-(--border-default) px-(--space-sm)"
          >
            닫기
          </button>
          <button
            type="button"
            popoverTarget={id}
            popoverTargetAction="hide"
            className="h-10.5 cursor-pointer rounded-(--radius-sm) border border-(--point-purple) bg-(--bg-charcoal) px-(--space-sm) text-(--text-inverse)"
          >
            확인 및 동의
          </button>
        </div>
      </footer>
    </div>
  );
}

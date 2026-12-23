import { Check } from 'lucide-react';

import { FieldError } from './FieldError';
import { TermsModal } from './TermsModal';

type TermsAgreementProps = {
  errorMessage?: string;
};

export function TermsAgreement({ errorMessage }: TermsAgreementProps) {
  return (
    <div>
      <div className="flex items-start gap-(--space-xs) leading-5.5">
        <label className="relative flex cursor-pointer items-start gap-(--space-xs)">
          <input
            type="checkbox"
            name="terms"
            aria-invalid={errorMessage ? true : undefined}
            aria-describedby={errorMessage ? 'terms-error' : undefined}
            className="peer mt-0.75 size-4 shrink-0 cursor-pointer appearance-none rounded-sm border border-(--point-purple) bg-(--bg-default) checked:border-(--point-purple-dark) checked:bg-(--point-purple-dark)"
          />
          <Check className="pointer-events-none absolute top-0.75 left-0 hidden size-4 text-(--text-inverse) peer-checked:block" />
          이용약관 및 개인정보처리방침에 동의합니다.
        </label>
        <button
          type="button"
          popoverTarget="terms-modal"
          className="shrink-0 cursor-pointer text-(length:--fs-caption) leading-5.5 text-(--text-link)"
        >
          자세히보기
        </button>
      </div>
      <FieldError id="terms-error" message={errorMessage} />
      <TermsModal id="terms-modal" />
    </div>
  );
}

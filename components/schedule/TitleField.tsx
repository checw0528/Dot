import { FieldError } from '@/components/auth/FieldError';

import { MAX_TITLE_LENGTH } from './schemas';

type TitleFieldProps = {
  defaultTitle: string;
  errorMessage?: string;
};

export function TitleField({ defaultTitle, errorMessage }: TitleFieldProps) {
  return (
    <label className="flex flex-col gap-1.5">
      <span className="leading-4.5 font-bold">
        제목 <span className="text-(--point-error)">*</span>
      </span>
      <input
        name="title"
        type="text"
        defaultValue={defaultTitle}
        placeholder="예: 14회 UX/UI 공모전"
        maxLength={MAX_TITLE_LENGTH}
        aria-invalid={errorMessage ? true : undefined}
        aria-describedby={errorMessage ? 'title-error' : undefined}
        className="input aria-invalid:bg-(--point-error-bg)!"
      />
      <FieldError id="title-error" message={errorMessage} />
    </label>
  );
}

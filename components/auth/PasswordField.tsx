import { Eye } from 'lucide-react';

import { FieldError } from './FieldError';

import type { ReactNode } from 'react';

type PasswordFieldProps = {
  id: string;
  label: string;
  placeholder: string;
  icon?: ReactNode;
  errorMessage?: string;
};

export function PasswordField({ id, label, placeholder, icon, errorMessage }: PasswordFieldProps) {
  const errorId = `${id}-error`;

  return (
    <div className="flex flex-col gap-1">
      <label htmlFor={id} className="leading-5 font-bold text-(--text-sub)">
        {label}
      </label>
      <div>
        <div className="input-box has-aria-invalid:border-(--point-error)! has-aria-invalid:bg-(--point-error-bg)!">
          {icon}
          <input
            id={id}
            name={id}
            type="password"
            autoComplete="new-password"
            placeholder={placeholder}
            aria-invalid={errorMessage ? true : undefined}
            aria-describedby={errorMessage ? errorId : undefined}
          />
          <button
            type="button"
            aria-label={`${label} 보기`}
            className="cursor-pointer text-(--text-sub)"
          >
            <Eye className="size-4" />
          </button>
        </div>
        <FieldError id={errorId} message={errorMessage} />
      </div>
    </div>
  );
}

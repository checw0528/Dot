import { FieldError } from '@/components/auth/FieldError';

type TextFieldProps = {
  label: string;
  name: string;
  defaultValue: string;
  placeholder: string;
  errorMessage?: string;
};

export function TextField({
  label,
  name,
  defaultValue,
  placeholder,
  errorMessage,
}: TextFieldProps) {
  const errorId = `${name}-error`;

  return (
    <div>
      <label className="flex flex-col gap-1">
        <span className="leading-5 font-bold">{label}</span>
        <input
          name={name}
          type="text"
          defaultValue={defaultValue}
          placeholder={placeholder}
          aria-invalid={errorMessage ? true : undefined}
          aria-describedby={errorMessage ? errorId : undefined}
          className="input aria-invalid:bg-(--point-error-bg)!"
        />
      </label>
      <FieldError id={errorId} message={errorMessage} />
    </div>
  );
}

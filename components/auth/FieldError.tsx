import { CircleAlert } from 'lucide-react';

type FieldErrorProps = {
  id: string;
  message?: string;
};

export function FieldError({ id, message }: FieldErrorProps) {
  if (!message) return null;

  return (
    <p id={id} role="alert" className="input-error-message items-start!">
      <CircleAlert className="mt-0.5 size-3.5 shrink-0" />
      <span className="whitespace-pre-line">{message}</span>
    </p>
  );
}

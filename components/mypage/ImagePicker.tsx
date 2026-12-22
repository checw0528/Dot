import { IMAGE_EXTENSIONS } from './schemas';

import type { ChangeEvent, ReactNode } from 'react';

type ImagePickerProps = {
  label: string;
  className: string;
  disabled?: boolean;
  onSelect: (file: File) => void;
  children: ReactNode;
};

// 버튼처럼 보이는 파일 선택 칸
export function ImagePicker({ label, className, disabled, onSelect, children }: ImagePickerProps) {
  const handleChange = (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) onSelect(file);
    event.target.value = ''; // 같은 파일을 다시 골라도 동작하게
  };

  return (
    <label className={`focus-within:outline-2 focus-within:outline-offset-2 ${className}`}>
      <input
        type="file"
        aria-label={label}
        accept={Object.keys(IMAGE_EXTENSIONS).join(',')}
        disabled={disabled}
        onChange={handleChange}
        className="sr-only"
      />
      {children}
    </label>
  );
}

'use client';

import { useEffect, useRef, useState } from 'react';
import { clsx } from 'clsx';

import { PeriodDialog } from './PeriodDialog';

import type { ReactNode } from 'react';
import type { DateRange } from './types';

type PeriodPickerProps = {
  children: ReactNode;
  triggerLabel: string;
  triggerClassName: string;
  title?: string;
  align?: 'left' | 'right';
  period: DateRange | null;
  today: string;
  onApply: (period: DateRange) => void;
};

// 누른 버튼 바로 아래에 달력을 띄운다. 바깥을 누르거나 Esc 키를 누르면 닫힌다.
export function PeriodPicker({
  children,
  triggerLabel,
  triggerClassName,
  title,
  align = 'left',
  period,
  today,
  onApply,
}: PeriodPickerProps) {
  const [isOpen, setIsOpen] = useState(false);
  const pickerRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!isOpen) return;

    const handlePointerDown = (event: PointerEvent) => {
      if (event.target instanceof Node && !pickerRef.current?.contains(event.target)) {
        setIsOpen(false);
      }
    };
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key !== 'Escape') return;
      setIsOpen(false);
      triggerRef.current?.focus();
    };

    document.addEventListener('pointerdown', handlePointerDown);
    document.addEventListener('keydown', handleKeyDown);

    return () => {
      document.removeEventListener('pointerdown', handlePointerDown);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen]);

  const handleToggle = () => setIsOpen((prev) => !prev);
  const handleClose = () => {
    setIsOpen(false);
    triggerRef.current?.focus();
  };

  const handleApply = (nextPeriod: DateRange) => {
    onApply(nextPeriod);
    handleClose();
  };

  return (
    <div ref={pickerRef} className="sm:relative">
      <button
        ref={triggerRef}
        type="button"
        onClick={handleToggle}
        aria-haspopup="dialog"
        aria-expanded={isOpen}
        aria-label={triggerLabel}
        className={triggerClassName}
      >
        {children}
      </button>
      {isOpen && (
        <div
          className={clsx(
            'absolute inset-x-0 z-20 mx-auto mt-1 max-w-95 sm:w-95',
            align === 'left' ? 'sm:right-auto' : 'sm:left-auto lg:right-auto lg:left-0',
          )}
        >
          <PeriodDialog
            title={title}
            period={period}
            today={today}
            onApply={handleApply}
            onClose={handleClose}
          />
        </div>
      )}
    </div>
  );
}

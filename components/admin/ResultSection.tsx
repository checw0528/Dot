import type { ReactNode } from 'react';

type ResultSectionProps = {
  title: string;
  count: number;
  children: ReactNode;
};

export function ResultSection({ title, count, children }: ResultSectionProps) {
  return (
    <section className="flex flex-col gap-3">
      <header className="flex items-center gap-(--space-xs)">
        <h2 className="text-(length:--fs-h4) leading-6.5 font-bold">{title}</h2>
        <span className="rounded-lg bg-(--bg-sub) px-(--space-xs) py-0.5 text-(length:--fs-caption) leading-4 font-medium">
          {count}건
        </span>
      </header>
      {children}
    </section>
  );
}

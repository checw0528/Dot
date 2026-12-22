import type { ReactNode } from 'react';

type AdminSectionProps = {
  id: string;
  title: string;
  description: string;
  summary: string;
  children: ReactNode;
};

export function AdminSection({ id, title, description, summary, children }: AdminSectionProps) {
  return (
    <section id={id} className="flex scroll-mt-(--space-xl) flex-col gap-3">
      <header className="flex flex-wrap items-end justify-between gap-1">
        <div>
          <h2 className="text-(length:--fs-h3) leading-7 font-medium">{title}</h2>
          <p className="text-(length:--fs-body-sub) leading-5 text-(--text-sub)">{description}</p>
        </div>
        <p className="text-(length:--fs-caption) leading-4 font-medium text-(--text-sub)">
          {summary}
        </p>
      </header>
      {children}
    </section>
  );
}

import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';

type BlogNavProps = {
  backHref: string;
  backLabel: string;
  sections: { id: string; label: string }[];
};

export function BlogNav({ backHref, backLabel, sections }: BlogNavProps) {
  return (
    <div className="dtb-sub">
      <Link className="dtb-back" href={backHref}>
        <ArrowLeft style={{ display: 'inline' }} /> {backLabel}
      </Link>
      <nav aria-label="블로그 메뉴">
        {sections.map(({ id, label }) => (
          <a key={id} href={`#${id}`}>
            {label}
          </a>
        ))}
      </nav>
    </div>
  );
}

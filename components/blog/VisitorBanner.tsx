import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';

export function VisitorBanner({ href }: { href: string }) {
  return (
    <div className="dtb-banner">
      <Link className="dtb-purple" href={href}>
        <ArrowLeft style={{ display: 'inline' }} /> 내화면으로 돌아가기
      </Link>
      방문자 시점으로 보고 있어요
    </div>
  );
}

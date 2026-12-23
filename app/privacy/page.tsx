import type { Metadata } from 'next';
import Link from 'next/link';

import { PRIVACY_TERMS } from '@/components/auth/terms-content';
import { ROUTES } from '@/lib/routes';

export const metadata: Metadata = {
  title: '개인정보처리방침',
  description: 'Dot 서비스 개인정보처리방침 전문',
};

export default function PrivacyPage() {
  return (
    <main className="mx-auto flex w-full max-w-3xl flex-1 flex-col gap-(--space-md) px-(--page-padding-x) py-(--space-lg)">
      <header className="flex flex-col gap-(--space-xs) border-b border-(--border-default) pb-(--space-sm)">
        <h1 className="type-heading">개인정보처리방침</h1>
        <p className="type-body text-(--text-sub)">
          Dot 서비스의 개인정보 수집·이용·보관 및 파기에 관한 안내입니다.
        </p>
      </header>

      <div className="flex flex-col gap-(--space-md)">
        {PRIVACY_TERMS.map((section) => (
          <section key={section.title} className="flex flex-col gap-(--space-xs)">
            <h2 className="type-subheading">{section.title}</h2>
            <p className="type-body text-(--text-sub)">{section.body}</p>
          </section>
        ))}
      </div>

      <footer className="mt-(--space-sm) border-t border-(--border-default) pt-(--space-sm)">
        <Link href={ROUTES.feed} className="text-(length:--fs-body-sub) text-(--text-link) underline">
          메인 피드로 돌아가기
        </Link>
      </footer>
    </main>
  );
}

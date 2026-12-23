import Link from 'next/link';
import { Mail } from 'lucide-react';

import { AuthLayout } from './AuthLayout';
import { ROUTES } from './auth-routes';

// 가입 후 메일 인증이 필요할 때 보여준다
export function SignupMailNotice() {
  return (
    <AuthLayout backHref={ROUTES.login}>
      <section className="flex flex-col gap-5 rounded-2xl border border-(--border-default) bg-(--bg-default) p-(--space-md) text-(length:--fs-body-sub)">
        <Mail className="size-6 text-(--text-default)" />
        <div className="flex flex-col gap-1">
          <h1 className="text-(length:--fs-h2) leading-9 font-medium text-(--text-default)">
            메일을 확인해 주세요
          </h1>
          <p className="leading-5.5 text-(--text-sub)">
            입력하신 주소로 인증 메일을 보냈어요. 메일의 링크를 누른 뒤 로그인해 주세요.
          </p>
        </div>
        <Link
          href={ROUTES.login}
          className="flex h-10.5 items-center justify-center rounded-lg bg-(--point-purple-dark) font-medium text-(--text-inverse)"
        >
          로그인하러 가기
        </Link>
      </section>
    </AuthLayout>
  );
}

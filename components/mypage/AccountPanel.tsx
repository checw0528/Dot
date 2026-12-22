import Link from 'next/link';
import { CircleCheck } from 'lucide-react';

import { ROUTES } from './mypage-routes';
import { PanelHeader } from './PanelHeader';

type AccountPanelProps = {
  email: string;
  isPasswordChanged: boolean;
};

export function AccountPanel({ email, isPasswordChanged }: AccountPanelProps) {
  return (
    <div className="flex flex-col gap-13 text-(length:--fs-body-sub) leading-5.5">
      <PanelHeader title="계정 관리" description="로그인 보안, 계정 탈퇴를 관리해요." />

      <section className="flex min-h-29.5 flex-wrap items-center justify-between gap-(--space-sm) rounded-lg bg-(--bg-sub) p-(--space-sm)">
        <div className="flex flex-col gap-1">
          <h4 className="text-(length:--fs-body) leading-6 font-bold">로그인 보안</h4>
          <p className="text-(--text-sub)">{email} · 비밀번호 변경 가능</p>
        </div>
        <Link
          href={ROUTES.password}
          scroll={false}
          className="flex h-9 items-center rounded-(--radius-sm) bg-(--point-purple) px-(--space-sm) leading-5 font-bold text-(--text-inverse)"
        >
          비밀번호 변경
        </Link>
      </section>

      <section className="flex flex-wrap items-center justify-between gap-(--space-sm) border-t border-(--border-default) px-(--space-sm) pt-8.5 lg:flex-nowrap">
        <div className="flex flex-col gap-1">
          <h4 className="text-(length:--fs-body) leading-6 font-bold">계정 삭제</h4>
          <p className="text-(--text-sub)">
            탈퇴 시 개인 블로그 주소와 대부분의 데이터가 삭제되지만,{' '}
            <strong className="font-bold text-(--text-default)">
              공개 글과 댓글은 &apos;탈퇴한 사용자&apos;로 남아요.
            </strong>
          </p>
        </div>
        <Link
          href={ROUTES.withdraw}
          scroll={false}
          className="flex h-9 shrink-0 items-center rounded-(--radius-sm) bg-(--point-error-bg) px-(--space-sm) leading-5 font-bold text-(--point-error)"
        >
          회원 탈퇴하기
        </Link>
      </section>

      {isPasswordChanged && (
        <p
          role="status"
          className="mx-auto flex h-13.5 w-full max-w-137.5 items-center justify-between rounded-(--radius-sm) bg-(--point-purple-darkest) px-(--space-sm) text-(--text-inverse)"
        >
          비밀번호를 변경했어요.
          <CircleCheck className="size-4" />
        </p>
      )}
    </div>
  );
}

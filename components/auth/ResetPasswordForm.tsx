import Link from 'next/link';
import { CircleCheck, Lock, RotateCcwKey, ShieldCheck } from 'lucide-react';

import { AuthLayout } from './AuthLayout';
import { ROUTES } from './auth-routes';
import { PasswordField } from './PasswordField';

type ResetPasswordFormProps = {
  email: string;
};

const PASSWORD_RULES = ['8자 이상', '영문·숫자 포함'];

// 퍼블리싱 단계: 비밀번호 변경과 조건 확인은 아직 연결하지 않았다
export function ResetPasswordForm({ email }: ResetPasswordFormProps) {
  return (
    <AuthLayout backHref={ROUTES.login}>
      <section className="flex flex-col gap-5 rounded-2xl border border-(--border-default) bg-(--bg-default) p-(--space-md) text-(length:--fs-body-sub)">
        <div className="flex flex-col gap-3">
          <div className="flex size-11 items-center justify-center text-(--text-default)">
            <RotateCcwKey className="size-6" />
          </div>
          <div className="flex flex-col gap-1">
            <h1 className="text-(length:--fs-h2) leading-9 font-medium text-(--text-default)">
              새 비밀번호 설정
            </h1>
            <p className="leading-5.5 text-(--text-sub)">
              {email} 계정에 사용할 새 비밀번호를 입력해 주세요.
            </p>
          </div>
        </div>

        <form className="flex flex-col gap-(--space-sm)">
          <div className="flex flex-col gap-(--space-xs)">
            <PasswordField
              id="password"
              label="새 비밀번호"
              placeholder="8자 이상 영문, 숫자 조합"
              icon={<Lock className="size-4.5 shrink-0" />}
            />
            <ul className="flex gap-3 text-(length:--fs-caption) leading-4.5 text-(--text-default)">
              {PASSWORD_RULES.map((rule) => (
                <li key={rule} className="flex items-center gap-1">
                  <CircleCheck className="size-3.75" />
                  {rule}
                </li>
              ))}
            </ul>
          </div>

          <PasswordField
            id="passwordConfirm"
            label="새 비밀번호 확인"
            placeholder="새 비밀번호를 한 번 더 입력해 주세요"
            icon={<ShieldCheck className="size-4.5 shrink-0" />}
          />

          <div className="flex gap-(--space-xs) pt-1 leading-5.5 font-medium">
            <Link
              href={ROUTES.login}
              className="flex h-10.5 items-center rounded-lg border border-(--border-default) px-(--space-sm) text-(--text-default)"
            >
              취소
            </Link>
            {/* 변경 기능을 연결할 때 type="submit"으로 바꾼다 */}
            <button
              type="button"
              className="h-10.5 flex-1 cursor-pointer rounded-lg bg-(--point-purple-dark) text-(--text-inverse)"
            >
              비밀번호 재설정 완료
            </button>
          </div>
        </form>
      </section>
    </AuthLayout>
  );
}

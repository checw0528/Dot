import { Mail } from 'lucide-react';

import { AuthLayout } from './AuthLayout';
import { ROUTES } from './auth-routes';

// 퍼블리싱 단계: 메일 보내기는 아직 연결하지 않았다
export function ForgotPasswordForm() {
  return (
    <AuthLayout backHref={ROUTES.login}>
      <section className="flex flex-col gap-5 rounded-2xl border border-(--border-default) bg-(--bg-default) p-(--space-md) text-(length:--fs-body-sub)">
        <div className="flex flex-col gap-3">
          <div className="flex size-11 items-center justify-center text-(--text-default)">
            <Mail className="size-6" />
          </div>
          <div className="flex flex-col gap-1">
            <h1 className="text-(length:--fs-h2) leading-9 font-medium text-(--text-default)">
              비밀번호 찾기
            </h1>
            <p className="leading-5.5 text-(--text-sub)">
              가입하신 이메일 주소를 입력하시면 비밀번호를 새로 설정할 수 있는 인증 링크를
              보내드려요.
            </p>
          </div>
        </div>

        <form className="flex flex-col gap-(--space-sm)">
          <div className="flex flex-col gap-1">
            <label htmlFor="email" className="leading-4 font-bold text-(--text-sub)">
              이메일 주소
            </label>
            <div className="input-box">
              <Mail className="size-4.5 shrink-0" />
              <input
                id="email"
                name="email"
                type="email"
                autoComplete="email"
                placeholder="seoyeon.ux@university.kr"
                aria-describedby="email-help"
              />
            </div>
            <p id="email-help" className="text-(length:--fs-caption) leading-4.5 text-(--text-sub)">
              프로필 설정에 등록된 로그인 이메일을 입력해 주세요.
            </p>
          </div>

          {/* 메일 기능을 연결할 때 type="submit"으로 바꾼다 */}
          <button
            type="button"
            className="h-10.5 cursor-pointer rounded-lg bg-(--point-purple-dark) leading-5.5 font-medium text-(--text-inverse)"
          >
            재설정 링크 보내기
          </button>
        </form>

        <div className="flex flex-wrap items-center justify-between gap-1 border-t border-(--border-default) pt-3 text-(length:--fs-caption) leading-4.5">
          <p className="text-(--text-default)">메일이 오지 않았나요?</p>
          <button type="button" className="cursor-pointer font-medium text-(--text-link)">
            인증 메일 다시 보내기
          </button>
        </div>
      </section>
    </AuthLayout>
  );
}

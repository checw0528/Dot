import Link from 'next/link';
import { ArrowLeft, Check, Eye } from 'lucide-react';

import { ROUTES } from './auth-routes';

// 퍼블리싱 단계: 로그인 처리와 비밀번호 보기는 아직 연결하지 않았다
export function LoginForm() {
  return (
    <main className="flex flex-1 items-center justify-center bg-(--bg-sub) px-(--page-padding-x) py-(--space-lg)">
      <div className="relative flex w-full max-w-105 flex-col gap-(--space-sm)">
        <Link
          href={ROUTES.feed}
          aria-label="뒤로가기"
          className="flex size-10 items-center justify-center rounded-(--radius-pill) border border-(--text-muted) bg-(--point-purple) text-(--text-inverse) md:absolute md:top-0 md:right-full md:mr-10"
        >
          <ArrowLeft className="size-4" />
        </Link>

        <section className="flex min-h-159.25 flex-col gap-(--space-md) rounded-lg border border-(--border-default) bg-(--bg-default) p-(--space-md) text-(length:--fs-body-sub) md:p-8">
          <Link
            href={ROUTES.feed}
            className="self-start text-(length:--fs-h4) leading-6.5 font-bold text-(--text-default)"
          >
            DOT
          </Link>

          <div className="flex flex-col gap-1">
            <h1 className="text-(length:--fs-h2) leading-8 font-bold text-(--text-default)">
              LOGIN
            </h1>
            <p className="leading-5.5 text-(--text-sub)">
              포트폴리오와 성장 기록을 이어서 관리해요.
            </p>
          </div>

          <div className="flex flex-col gap-3">
            <form className="flex flex-col gap-(--space-sm)">
              <div className="flex flex-col gap-1">
                <label htmlFor="email" className="leading-5 font-bold text-(--text-sub)">
                  이메일
                </label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  placeholder="name@university.ac.kr"
                  className="input"
                />
              </div>

              <div className="flex flex-col gap-1">
                <label htmlFor="password" className="leading-5 font-bold text-(--text-sub)">
                  비밀번호
                </label>
                <div className="input-box">
                  <input
                    id="password"
                    name="password"
                    type="password"
                    autoComplete="current-password"
                    placeholder="비밀번호를 입력해 주세요"
                  />
                  <button
                    type="button"
                    aria-label="비밀번호 보기"
                    className="cursor-pointer text-(--text-sub)"
                  >
                    <Eye className="size-4" />
                  </button>
                </div>
              </div>

              <div className="flex items-center justify-between">
                <label className="relative flex cursor-pointer items-center gap-(--space-xs) leading-5.5 text-(--text-sub)">
                  <input
                    type="checkbox"
                    name="keepLogin"
                    className="peer size-4 cursor-pointer appearance-none rounded-sm border border-(--border-default) bg-(--bg-default) checked:border-(--point-purple-dark) checked:bg-(--point-purple-dark)"
                  />
                  <Check className="pointer-events-none absolute left-0 hidden size-4 text-(--text-inverse) peer-checked:block" />
                  로그인 상태 유지
                </label>
                <Link
                  href={ROUTES.forgotPassword}
                  className="text-(length:--fs-caption) leading-4 font-medium text-(--point-functional)"
                >
                  비밀번호 찾기
                </Link>
              </div>

              {/* 로그인 기능을 연결할 때 type="submit"으로 바꾼다 (지금 submit이면 비밀번호가 주소창에 노출됨) */}
              <button
                type="button"
                className="h-9 cursor-pointer rounded-(--radius-sm) bg-(--point-purple-dark) leading-5 font-semibold text-(--text-inverse)"
              >
                로그인하기
              </button>
            </form>

            <p className="flex justify-center gap-1 border-t border-(--point-purple) pt-(--space-sm) leading-5.5 text-(--text-muted)">
              아직 계정이 없으신가요?
              <Link href={ROUTES.signup} className="font-semibold text-(--text-default)">
                회원가입
              </Link>
            </p>
          </div>
        </section>
      </div>
    </main>
  );
}

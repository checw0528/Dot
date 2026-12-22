import Link from 'next/link';
import { Check } from 'lucide-react';

import { ROUTES } from './admin-routes';

const TIPS = [
  '단어의 철자나 띄어쓰기가 정확한지 확인해 주세요.',
  '회원 닉네임 대신 이메일 아이디나 게시글 제목 일부로 검색해 보세요.',
  '이미 영구 삭제된 게시글·댓글은 검색 결과에 포함되지 않아요.',
];

export function SearchTips() {
  return (
    <section className="mx-auto mt-(--space-xl) flex min-h-112 w-full max-w-166 flex-col items-center justify-center gap-(--space-lg) rounded-lg border border-(--text-default) bg-(--bg-sub) p-(--space-md)">
      <h2 className="text-(length:--fs-h3) leading-7 font-medium">검색 팁</h2>
      <ul className="flex flex-col gap-5">
        {TIPS.map((tip) => (
          <li key={tip} className="flex gap-1 text-(length:--fs-body-sub) leading-5.5">
            <Check className="mt-0.75 size-4 shrink-0" />
            {tip}
          </li>
        ))}
      </ul>
      <Link
        href={ROUTES.admin}
        className="mt-(--space-sm) flex h-9.5 w-56.5 items-center justify-center rounded-lg bg-(--bg-strong) text-(length:--fs-body-sub) leading-4.5 font-bold text-(--text-inverse)"
      >
        관리자 홈으로
      </Link>
    </section>
  );
}

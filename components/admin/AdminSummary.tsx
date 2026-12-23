import { Ban, FileText, MessageSquareText, ShieldCheck, Users } from 'lucide-react';

import type { AdminStats } from './types';

type AdminSummaryProps = {
  stats: AdminStats | null; // 불러오지 못하면 숫자 대신 '-'를 보여준다
};

const SUMMARY_ITEMS = [
  { label: '전체 회원 수', key: 'totalUsers', unit: '명', Icon: Users, isWarning: false },
  { label: '이용정지 회원 수', key: 'suspendedUsers', unit: '명', Icon: Ban, isWarning: true },
  { label: '전체 게시글 수', key: 'totalPosts', unit: '개', Icon: FileText, isWarning: false },
  {
    label: '전체 댓글 수',
    key: 'totalComments',
    unit: '개',
    Icon: MessageSquareText,
    isWarning: false,
  },
] as const;

export function AdminSummary({ stats }: AdminSummaryProps) {
  return (
    <section
      aria-label="관리자 대시보드 요약"
      className="flex flex-col gap-(--space-sm) border-b border-(--text-muted)"
    >
      <div className="flex flex-wrap items-center justify-between gap-(--space-sm) rounded-2xl bg-(--bg-charcoal) p-5 text-(--text-inverse)">
        <div className="flex items-center gap-3.5 lg:flex-1">
          <span className="flex size-10 shrink-0 items-center justify-center rounded-(--radius-md) bg-(--raw-navy-line)">
            <ShieldCheck className="size-4" />
          </span>
          <div className="flex flex-col gap-1 text-(length:--fs-body-sub) leading-5">
            <p className="font-bold">관리자 전용 페이지 · RLS 접근 제어 적용 중</p>
            <p>
              이 페이지는 관리자 권한(role=관리자) 계정만 접근할 수 있으며, Supabase Row Level
              Security(RLS) 및 서버 측 검증이 적용되어 있어요.
            </p>
          </div>
        </div>
        <span className="flex h-7.5 items-center gap-1.5 rounded-(--radius-pill) border border-(--text-default) bg-(--bg-default) px-3 text-(length:--fs-caption) leading-4 font-medium text-(--text-default)">
          <ShieldCheck className="size-3.5" />
          RLS 활성
        </span>
      </div>

      <dl className="grid grid-cols-2 gap-(--space-sm) lg:grid-cols-4">
        {SUMMARY_ITEMS.map(({ label, key, unit, Icon, isWarning }) => (
          <div key={label} className="flex h-37 flex-col items-center justify-center gap-1">
            <Icon
              className={isWarning ? 'size-8 text-(--point-error)' : 'size-8 text-(--text-default)'}
            />
            <dt className="text-(length:--fs-body-sub) leading-5.5 text-(--text-sub)">{label}</dt>
            <dd className="flex items-baseline gap-1.5 text-(length:--fs-body-sub) text-(--text-sub)">
              <span
                className={
                  isWarning
                    ? 'text-(length:--fs-h3) leading-7 font-bold text-(--point-error)'
                    : 'text-(length:--fs-h3) leading-7 font-bold text-(--text-default)'
                }
              >
                {stats?.[key] ?? '-'}
              </span>
              {unit}
            </dd>
          </div>
        ))}
      </dl>
    </section>
  );
}

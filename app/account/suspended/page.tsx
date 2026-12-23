import { ShieldAlert } from 'lucide-react';
import type { Metadata } from 'next';
import { Suspense } from 'react';

import { logout } from '@/components/auth/actions';
import { formatDateTime } from '@/lib/date';
import { createClient } from '@/lib/supabase/server';

export const metadata: Metadata = {
  title: '이용 정지 안내',
  description: '계정 이용 정지 사유 및 해제 예정일을 안내합니다.',
};

const DURATION_LABELS: Record<string, string> = {
  '1d': '1일 정지',
  '3d': '3일 정지',
  '7d': '7일 정지',
  '1m': '1개월 정지',
  '1y': '1년 정지',
  permanent: '영구 정지',
};

async function SuspendedDetails() {
  const supabase = await createClient();
  const { data, error } = await supabase.rpc('get_my_suspension');

  if (error) {
    console.error('[SuspendedPage] get_my_suspension failed', error);
  }

  const info = data?.[0] ?? null;
  const durationLabel = info?.suspended_duration
    ? (DURATION_LABELS[info.suspended_duration] ?? info.suspended_duration)
    : '이용 정지';

  return (
    <section className="w-full max-w-lg rounded-(--radius-md) border border-(--border-default) bg-(--bg-default) p-(--space-md)">
      <div className="flex flex-col items-center gap-(--space-xs) text-center">
        <ShieldAlert className="size-10 text-(--point-error)" />
        <h1 className="type-heading">계정 이용이 정지되었어요</h1>
        <p className="type-body text-(--text-sub)">
          운영 정책 위반으로 서비스 이용이 제한된 계정입니다.
        </p>
      </div>

      <dl className="mt-(--space-md) flex flex-col gap-(--space-xs) rounded-(--radius-sm) border border-(--point-error) bg-(--point-error-bg) p-(--space-sm) text-(length:--fs-body-sub)">
        <div className="flex justify-between gap-(--space-sm)">
          <dt className="shrink-0 font-medium text-(--text-sub)">정지 기간</dt>
          <dd className="text-right font-semibold text-(--point-error)">{durationLabel}</dd>
        </div>
        <div className="flex justify-between gap-(--space-sm)">
          <dt className="shrink-0 font-medium text-(--text-sub)">정지 사유</dt>
          <dd className="text-right text-(--text-default)">
            {info?.suspended_reason ?? '관리자 조치로 이용이 제한되었습니다.'}
          </dd>
        </div>
        {info?.suspended_at && (
          <div className="flex justify-between gap-(--space-sm)">
            <dt className="shrink-0 font-medium text-(--text-sub)">정지 시작일</dt>
            <dd className="text-right text-(--text-default)">
              {formatDateTime(info.suspended_at)}
            </dd>
          </div>
        )}
        <div className="flex justify-between gap-(--space-sm)">
          <dt className="shrink-0 font-medium text-(--text-sub)">해제 예정일</dt>
          <dd className="text-right font-medium text-(--text-default)">
            {info?.is_permanently_suspended
              ? '영구 정지 (해제 예정일 없음)'
              : info?.suspended_until
                ? formatDateTime(info.suspended_until)
                : '확인 불가'}
          </dd>
        </div>
      </dl>

      <form action={logout} className="mt-(--space-md) flex justify-center">
        <button
          type="submit"
          className="cursor-pointer rounded-(--radius-sm) bg-(--button-primary) px-(--space-md) py-(--space-xs) text-(length:--fs-body-sub) font-medium text-(--text-inverse)"
        >
          로그아웃
        </button>
      </form>
    </section>
  );
}

export default function SuspendedPage() {
  return (
    <main className="flex flex-1 items-center justify-center p-(--space-md)">
      <Suspense
        fallback={
          <div className="h-72 w-full max-w-lg rounded-(--radius-md) border border-(--border-default) bg-(--bg-sub)" />
        }
      >
        <SuspendedDetails />
      </Suspense>
    </main>
  );
}

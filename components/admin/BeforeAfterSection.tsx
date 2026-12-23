import { ArrowLeft, ArrowRight, Columns2, Info } from 'lucide-react';

import { MOCK_AFTER, MOCK_BEFORE } from './growth-mock-data';
import { GrowthSnapshot } from './GrowthSnapshot';

const ARROW_CLASS =
  'flex size-8 cursor-pointer items-center justify-center rounded-(--radius-sm) border border-(--border-default)';

// 퍼블리싱 단계: 비교 넘기기와 새 비교 등록은 아직 연결하지 않았다
export function BeforeAfterSection() {
  return (
    <section className="flex flex-col gap-(--space-xs) text-(length:--fs-body-sub) leading-5.5">
      <header className="flex flex-wrap items-center justify-between gap-(--space-xs)">
        <div className="flex flex-wrap items-center gap-(--space-xs)">
          <h2 className="text-(length:--fs-h3) leading-7 font-medium">Before & After 비교</h2>
          <p className="rounded-sm border border-(--border-default) bg-(--bg-sub) px-(--space-xs) py-0.5 text-(--text-sub)">
            기간: 비교 1 (2025.03 ~ 2026.12)
          </p>
        </div>
        <div className="flex items-center gap-(--space-xs)">
          <button type="button" aria-label="이전 비교" className={ARROW_CLASS}>
            <ArrowLeft className="size-3.5" />
          </button>
          <button type="button" aria-label="다음 비교" className={ARROW_CLASS}>
            <ArrowRight className="size-3.5" />
          </button>
          <p className="flex h-9 items-center rounded-lg border border-(--border-default) px-6.5 text-(length:--fs-caption) font-medium whitespace-nowrap max-sm:px-3">
            비교 1 (1/3)
          </p>
          <button
            type="button"
            className="flex h-9 cursor-pointer items-center gap-1.5 rounded-(--radius-sm) bg-(--button-primary) px-3.5 font-medium whitespace-nowrap text-(--text-inverse)"
          >
            <Columns2 className="size-3.5" />새 비교 등록
          </button>
        </div>
      </header>

      <div className="flex flex-col gap-(--space-xs) rounded-(--radius-md) border border-(--border-default) p-(--space-sm) font-medium">
        <div className="flex flex-wrap items-center justify-between gap-(--space-xs) px-(--space-xs)">
          <p className="flex items-start gap-1.5">
            <Info className="mt-0.75 size-4 shrink-0" />
            현재 설정된 기간(2025.03~2026.12)의 작업물 변화와 분야별 비중을 한눈에 비교해요.
          </p>
          <p className="rounded-lg border border-(--border-default) px-(--space-xs) py-0.5 text-(length:--fs-caption) leading-4 text-(--text-sub)">
            최근 1년(12개월) 기준 · 실시간 반영
          </p>
        </div>
        <div className="flex justify-between max-xl:flex-col max-xl:items-center max-xl:gap-(--space-sm)">
          <GrowthSnapshot snapshot={MOCK_BEFORE} />
          <div className="border-(--text-default) max-xl:w-full max-xl:border-t xl:border-l" />
          <GrowthSnapshot snapshot={MOCK_AFTER} isAfter />
        </div>
        <p className="rounded-lg bg-(--bg-sub) px-(--space-xs) py-1.5">
          변화 요약: 카드당 정보 항목을 7개에서 4개로 줄이고 12컬럼 그리드를 적용해 탐색 속도를
          개선했어요.
        </p>
      </div>
    </section>
  );
}

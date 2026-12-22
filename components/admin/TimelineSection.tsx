import { MOCK_MILESTONES } from './growth-mock-data';
import { MilestoneItem } from './MilestoneItem';

const PERIODS = ['최근 6개월 (기본)', '2026년 전체', '2025 ~ 2026년', '2024년 하반기 (초기 기록)'];

// 퍼블리싱 단계: 기간 버튼은 첫 번째가 선택된 모양만 보여준다
export function TimelineSection() {
  return (
    <section className="flex flex-col gap-1 text-(length:--fs-caption) leading-4 font-medium">
      <header className="flex flex-wrap items-center justify-between gap-(--space-xs)">
        <div className="flex flex-wrap items-center gap-(--space-xs)">
          <h2 className="text-(length:--fs-h3) leading-7">활동 타임라인</h2>
          <p className="rounded-sm border border-(--point-purple) bg-(--bg-sub) px-(--space-xs) py-0.5">
            기간: 2026.07 ~ 2026.12
          </p>
        </div>
        <p className="text-(--text-sub)">순서: 최근 6개월 · {MOCK_MILESTONES.length}개 마일스톤</p>
      </header>

      <div className="flex flex-col gap-(--space-xs) rounded-(--radius-md) border border-(--border-default) p-(--space-sm)">
        <div className="flex flex-wrap items-center justify-between gap-(--space-xs)">
          <div className="flex flex-wrap gap-1.5">
            {PERIODS.map((period, i) => (
              <button
                key={period}
                type="button"
                aria-pressed={i === 0}
                className="h-6.5 cursor-pointer rounded-(--radius-pill) border border-(--border-default) bg-(--bg-sub) px-2.5 aria-pressed:border-(--button-primary) aria-pressed:bg-(--button-primary) aria-pressed:text-(--text-inverse)"
              >
                {period}
              </button>
            ))}
          </div>
          <p className="text-(--text-muted)">타임라인 보기 · 날짜별 정렬 · 기간 설정</p>
        </div>

        <ol className="grid gap-(--space-xs) py-(--space-sm) sm:grid-cols-2 xl:grid-cols-6 xl:gap-0 xl:pt-17 xl:pb-13">
          {MOCK_MILESTONES.map((milestone, i) => (
            <MilestoneItem
              key={milestone.id}
              milestone={milestone}
              isAbove={i % 2 === 0}
              monthLabel={i === 0 ? '7월' : undefined}
            />
          ))}
        </ol>

        <footer className="flex flex-wrap justify-between gap-(--space-xs) border-t border-(--border-default) pt-1">
          <ul className="flex flex-wrap gap-(--space-sm)">
            {['공개 게시글', '활동 이력'].map((label) => (
              <li key={label} className="flex items-center gap-1">
                <span className="size-2 rounded-(--radius-pill) bg-(--text-default)" />
                {label}
              </li>
            ))}
            <li>필터링: 포트폴리오 · 프로젝트 · 작업물</li>
          </ul>
          <p className="text-(--text-muted)">현재 페이지 1/2 · 총 12개 마일스톤</p>
        </footer>
      </div>
    </section>
  );
}

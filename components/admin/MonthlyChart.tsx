import { clsx } from 'clsx';

type MonthlyChartProps = {
  counts: { month: string; count: number }[];
  maxCount: number; // Before와 After 막대를 같은 눈금으로 그린다
  isHighlighted: boolean; // AFTER 쪽은 최근 달로 갈수록 진하게 칠한다
};

const MAX_BAR_HEIGHT = 80;

export function MonthlyChart({ counts, maxCount, isHighlighted }: MonthlyChartProps) {
  const totalCount = counts.reduce((sum, { count }) => sum + count, 0);

  return (
    <div className="flex flex-1 flex-col gap-3.5 p-(--space-xs)">
      <h4 className="flex items-center justify-between text-(length:--fs-h3) leading-7 font-medium">
        월별 작업물 개수
        <span className="text-(length:--fs-caption) text-(--text-sub)">건수</span>
      </h4>
      <ol
        className={clsx(
          'flex h-28 items-end gap-1.5 border-b pb-1 text-center text-(length:--fs-caption) leading-4 font-medium',
          isHighlighted ? 'border-(--point-purple)' : 'border-(--bg-default)',
        )}
      >
        {counts.map(({ month, count }, i) => (
          <li key={month} title={`${month} · ${count}건`} className="flex flex-1 flex-col gap-0.5">
            {count}
            <span
              style={{ height: (count / Math.max(maxCount, 1)) * MAX_BAR_HEIGHT + 4 }}
              className={clsx(
                'rounded-t-(--radius-sm)',
                !isHighlighted && 'bg-(--border-default)',
                isHighlighted && i < counts.length - 2 && 'bg-(--point-purple)',
                isHighlighted && i === counts.length - 2 && 'bg-(--point-purple-dark)',
                isHighlighted && i === counts.length - 1 && 'bg-(--text-default)',
              )}
            />
          </li>
        ))}
      </ol>
      <p className="text-(length:--fs-caption) leading-4 font-medium text-(--text-sub)">
        {counts.length}개월 총 {totalCount}건 등록
      </p>
    </div>
  );
}

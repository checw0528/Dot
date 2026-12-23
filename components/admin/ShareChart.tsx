type ShareChartProps = {
  shares: { label: string; percent: number }[];
};

export function ShareChart({ shares }: ShareChartProps) {
  return (
    <div className="flex flex-1 flex-col gap-1 p-(--space-xs) text-(length:--fs-caption) leading-4 font-medium text-(--text-sub)">
      <h4 className="flex items-center justify-between text-(length:--fs-h3) leading-7 text-(--text-default)">
        분야별 작업 비중
        <span className="text-(length:--fs-caption) text-(--text-sub)">%</span>
      </h4>
      <ul className="flex flex-col gap-1.5">
        {shares.map(({ label, percent }) => (
          <li key={label} className="flex flex-col gap-0.5">
            <span className="flex justify-between">
              {label}
              <span>{percent}%</span>
            </span>
            <span className="h-1.5 rounded-(--radius-pill) bg-(--border-default)">
              <span
                style={{ width: `${percent}%` }}
                className="block h-full rounded-(--radius-pill) bg-(--text-default)"
              />
            </span>
          </li>
        ))}
      </ul>
      <p>{shares.length === 0 ? '이 기간에는 작업물이 없어요.' : '작업 유형 기준 비율'}</p>
    </div>
  );
}

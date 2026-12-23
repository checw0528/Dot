import { WORK_TYPE_LABELS } from './work-types';

import type { WorkTypeRatio } from './types';

type WorkTypeRatioListProps = {
  ratios: WorkTypeRatio[];
};

export function WorkTypeRatioList({ ratios }: WorkTypeRatioListProps) {
  return (
    <div>
      <div className="flex items-center justify-between">
        <h4 className="text-(length:--fs-h3) leading-7 font-medium tracking-tight">
          분야별 작업 비중
        </h4>
        <span className="type-caption text-(--text-sub)" aria-hidden>
          %
        </span>
      </div>
      <ul className="mt-1 flex flex-col gap-1.5">
        {ratios.map(({ workType, percent }) => (
          <li key={workType}>
            <div className="type-caption flex justify-between">
              <span>{WORK_TYPE_LABELS[workType]}</span>
              <span>{percent}%</span>
            </div>
            <div className="mt-0.5 h-1.5 overflow-clip rounded-full bg-(--border-default)">
              <div
                style={{ width: `${percent}%` }}
                className="h-full rounded-full bg-(--button-primary)"
              />
            </div>
          </li>
        ))}
      </ul>
      <p className="type-caption mt-1">작업 유형 기준 비율</p>
    </div>
  );
}

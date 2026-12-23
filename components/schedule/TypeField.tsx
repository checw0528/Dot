import { SCHEDULE_TYPE_LABELS, SCHEDULE_TYPES } from './schemas';

import type { ScheduleType } from './schemas';

type TypeFieldProps = {
  defaultType: ScheduleType;
};

export function TypeField({ defaultType }: TypeFieldProps) {
  return (
    <fieldset>
      <legend className="mb-1.5 leading-4.5 font-bold">
        유형 <span className="text-(--point-error)">*</span>
      </legend>
      <div className="flex flex-wrap gap-1 text-(length:--fs-caption) leading-4 font-medium">
        {SCHEDULE_TYPES.map((type) => (
          <label
            key={type}
            className="flex h-7.5 cursor-pointer items-center rounded-(--radius-pill) border border-(--border-default) bg-(--bg-sub) px-3 text-(--text-sub) has-checked:border-(--bg-strong) has-checked:bg-(--bg-strong) has-checked:text-(--text-inverse) has-focus-visible:outline-2 has-focus-visible:outline-(--point-purple)"
          >
            <input
              type="radio"
              name="type"
              value={type}
              defaultChecked={type === defaultType}
              className="sr-only"
            />
            {SCHEDULE_TYPE_LABELS[type]}
          </label>
        ))}
      </div>
    </fieldset>
  );
}

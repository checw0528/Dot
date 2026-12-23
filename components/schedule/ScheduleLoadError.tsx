type ScheduleLoadErrorProps = {
  className?: string;
};

export function ScheduleLoadError({ className = '' }: ScheduleLoadErrorProps) {
  return (
    <p
      role="alert"
      className={`flex items-center justify-center rounded-(--radius-sm) bg-(--bg-sub) p-(--space-md) text-center text-(length:--fs-body-sub) leading-5.5 text-(--text-sub) ${className}`}
    >
      일정을 불러오지 못했어요. 잠시 후 새로고침해 주세요.
    </p>
  );
}

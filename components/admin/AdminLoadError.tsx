type AdminLoadErrorProps = {
  label: string; // 예: '회원 목록'
};

export function AdminLoadError({ label }: AdminLoadErrorProps) {
  return (
    <p
      role="alert"
      className="border border-(--border-default) bg-(--bg-sub) p-(--space-md) text-center text-(length:--fs-body-sub) leading-5.5 text-(--text-sub)"
    >
      {label}을 불러오지 못했어요. 잠시 후 새로고침해 주세요.
    </p>
  );
}

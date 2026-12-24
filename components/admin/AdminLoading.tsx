// 관리자 화면이나 목록을 불러오는 동안 그 자리에 보여준다
export function AdminLoading() {
  return (
    <p
      role="status"
      className="flex min-h-80 items-center justify-center text-(length:--fs-body-sub) leading-5.5 text-(--text-sub)"
    >
      불러오는 중이에요.
    </p>
  );
}

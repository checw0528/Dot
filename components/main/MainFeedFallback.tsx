// 메인 화면 데이터를 불러오는 동안 하얀 화면 대신 제목을 먼저 보여준다.
export function MainFeedFallback() {
  return (
    <main aria-busy className="page flex w-full flex-1 flex-col items-center pt-(--space-lg)">
      <div className="pt-(--space-lg) text-center">
        <h1 className="type-display">Portfolio by Category</h1>
        <p className="type-body mt-(--space-sm)">
          다양한 분야의 포트폴리오를 카테고리별로 한눈에 탐색해 보세요
        </p>
      </div>
      <div className="mt-(--space-lg) h-102.5 w-full max-w-92 animate-pulse rounded-xs bg-(--bg-sub) shadow-xl" />
    </main>
  );
}

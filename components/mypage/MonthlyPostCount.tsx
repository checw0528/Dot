import { getMonthlyPostCount } from './queries';

export async function MonthlyPostCount() {
  const count = await getMonthlyPostCount();
  if (count === null) return null;

  return (
    <p className="text-(length:--fs-caption) leading-4 font-medium text-(--point-purple)">
      이번 달 +{count}건
    </p>
  );
}

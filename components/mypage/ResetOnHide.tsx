'use client';

import { Fragment, useEffect, useState } from 'react';

import type { ReactNode } from 'react';

type ResetOnHideProps = {
  children: ReactNode;
};

// Next.js는 떠난 화면을 숨겨 두었다가 다시 쓴다. 창을 닫으면 입력하던 값이 남지 않게 새로 만든다
export function ResetOnHide({ children }: ResetOnHideProps) {
  const [resetCount, setResetCount] = useState(0);

  useEffect(() => () => setResetCount((prev) => prev + 1), []);

  return <Fragment key={resetCount}>{children}</Fragment>;
}

'use client';

import { useLayoutEffect, useState } from 'react';

import { BlogEditForm, type BlogEditFormProps } from './BlogEditForm';

// 화면을 떠나면 저장하지 않은 입력이 숨겨진 채 남지 않도록 새로 시작합니다.
export function BlogEditPage(props: BlogEditFormProps) {
  const [resetCount, setResetCount] = useState(0);
  useLayoutEffect(() => () => setResetCount((count) => count + 1), []);

  return <BlogEditForm key={resetCount} {...props} />;
}

'use client';

import { useLayoutEffect, useState } from 'react';

import { PostForm, type PostFormProps } from './PostForm';

// key가 바뀌면 작성 화면이 새로 시작됩니다 (다른 임시저장 글을 열 때, 화면을 떠났을 때).
export function PostEditorPage(props: PostFormProps) {
  const [resetCount, setResetCount] = useState(0);
  const handleReset = () => setResetCount((count) => count + 1);

  // 화면을 떠나면 입력한 내용이 숨겨진 채 남지 않도록 새로 시작합니다.
  useLayoutEffect(() => () => setResetCount((count) => count + 1), []);

  return (
    <PostForm key={`${props.post?.id ?? 'new'}-${resetCount}`} {...props} onReset={handleReset} />
  );
}

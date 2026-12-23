import { useTransition } from 'react';

import { togglePin } from './actions';

// 상세 화면과 갤러리의 별 버튼이 함께 씁니다.
export function usePinToggle(showToast: (message: string) => void) {
  const [isPending, startTransition] = useTransition();

  const handlePinToggle = (postId: number) =>
    startTransition(async () => {
      try {
        const result = await togglePin(postId);
        if (!result.ok) showToast(result.message);
        else
          showToast(
            result.isPinned ? '대표 작업물로 고정했어요.' : '대표 작업물 고정을 해제했어요.',
          );
      } catch {
        showToast('대표 작업물을 바꾸지 못했어요. 다시 시도해 주세요.');
      }
    });

  return { isPending, handlePinToggle };
}

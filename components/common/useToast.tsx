import { useState } from 'react';

import { Toast } from './Toast';

// 화면 아래쪽 가운데에 잠깐 뜨는 알림. toast를 화면에 넣고 showToast('문구')로 띄운다
export function useToast() {
  const [current, setCurrent] = useState({ id: 0, message: '' });

  const showToast = (message: string) => setCurrent((prev) => ({ id: prev.id + 1, message }));
  const hideToast = () => setCurrent((prev) => ({ ...prev, message: '' }));

  const toast = current.message && (
    <Toast
      key={current.id} // 연달아 띄우면 처음부터 다시 보여준다
      message={current.message}
      onDone={hideToast}
    />
  );

  return { toast, showToast };
}

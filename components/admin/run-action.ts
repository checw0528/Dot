import type { ActionResult } from '@/components/auth/types';

// 인터넷이 끊겨도 오류 화면으로 넘어가 입력한 내용을 잃지 않게 한다
export async function runAction(action: () => Promise<ActionResult>): Promise<ActionResult> {
  try {
    return await action();
  } catch (error) {
    console.error('[runAction]', error);
    return { ok: false, message: '처리하지 못했어요. 인터넷 연결을 확인해 주세요.' };
  }
}

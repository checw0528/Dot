import { unstable_rethrow } from 'next/navigation';

import { ROUTES } from '@/lib/routes';

import type { ActionResult } from './types';

// 인터넷이 끊겨도 오류 화면으로 넘어가 입력한 내용을 잃지 않게 한다. 저장하는 화면이 모두 같이 쓴다
export async function runAction(action: () => Promise<ActionResult>): Promise<ActionResult> {
  try {
    return await action();
  } catch (error) {
    unstable_rethrow(error); // redirect()도 오류로 전달되므로 화면 이동은 그대로 진행한다
    console.error('[runAction]', error);
    if (await isSuspended()) {
      return {
        ok: false,
        message: '이용이 정지되어 처리하지 못했어요. 새로고침하면 자세한 안내를 볼 수 있어요.',
      };
    }
    return { ok: false, message: '연결하지 못했어요. 인터넷 연결을 확인해 주세요.' };
  }
}

// 쓰는 중에 정지되면 proxy.ts가 저장 요청을 안내 화면으로 돌려보내 오류가 난다. 지금 화면도 안내로 넘어가는지 본다
async function isSuspended() {
  try {
    const response = await fetch(window.location.href, { method: 'HEAD' });
    return new URL(response.url).pathname === ROUTES.suspended;
  } catch {
    return false; // 정말 인터넷이 끊긴 경우
  }
}
